import fs from "fs";
import path from "path";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { Role } from "@/types";
import { EmailService } from "./email.service";

export interface StoredUser {
  id: string;
  name: string | null;
  email: string;
  passwordHash: string;
  role: Role;
  image: string | null;
  createdAt: Date;
}

export class DuplicateEmailError extends Error {
  constructor(message = "An account with this email address already exists. Please sign in instead.") {
    super(message);
    this.name = "DuplicateEmailError";
  }
}

// Built-in demo accounts for portfolio presentations and local testing without Postgres
const DEFAULT_DEMO_USERS: StoredUser[] = [
  {
    id: "user-admin-demo",
    name: "Victoria Laurent",
    email: "admin@verdelle.botanical",
    passwordHash: "$2a$10$EwuAeK20uWvDWB5SD3QwQuowS5wdgcTCXpqBiRlLMFYRqVr7mRJT2", // Verdelle@2025
    role: "ADMIN",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80",
    createdAt: new Date("2025-01-01"),
  },
  {
    id: "user-staff-demo",
    name: "Julian Brooks",
    email: "staff@verdelle.botanical",
    passwordHash: "$2a$10$EwuAeK20uWvDWB5SD3QwQuowS5wdgcTCXpqBiRlLMFYRqVr7mRJT2", // Verdelle@2025
    role: "STAFF",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80",
    createdAt: new Date("2025-01-01"),
  },
  {
    id: "user-customer-demo",
    name: "Siddharth Verma",
    email: "customer@verdelle.botanical",
    passwordHash: "$2a$10$EwuAeK20uWvDWB5SD3QwQuowS5wdgcTCXpqBiRlLMFYRqVr7mRJT2", // Verdelle@2025
    role: "CUSTOMER",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80",
    createdAt: new Date("2025-01-01"),
  },
];

const DEMO_STORE_PATH = path.join(process.cwd(), ".demo-users.json");

declare global {
  // eslint-disable-next-line no-var
  var __VERDELLE_DEMO_USERS__: Map<string, StoredUser> | undefined;
}

function getDemoUserMap(): Map<string, StoredUser> {
  if (!globalThis.__VERDELLE_DEMO_USERS__) {
    const map = new Map<string, StoredUser>();

    // 1. Populate defaults
    for (const user of DEFAULT_DEMO_USERS) {
      map.set(user.email.toLowerCase(), { ...user });
    }

    // 2. Read from disk cache if exists
    try {
      if (fs.existsSync(DEMO_STORE_PATH)) {
        const raw = fs.readFileSync(DEMO_STORE_PATH, "utf-8");
        const list: StoredUser[] = JSON.parse(raw);
        for (const item of list) {
          map.set(item.email.toLowerCase(), {
            ...item,
            createdAt: new Date(item.createdAt),
          });
        }
      }
    } catch {
      // Ignore disk read errors
    }

    globalThis.__VERDELLE_DEMO_USERS__ = map;
  }

  return globalThis.__VERDELLE_DEMO_USERS__;
}

function persistDemoUsers(map: Map<string, StoredUser>) {
  try {
    const list = Array.from(map.values());
    fs.writeFileSync(DEMO_STORE_PATH, JSON.stringify(list, null, 2), "utf-8");
  } catch {
    // Gracefully ignore file write issues (e.g. read-only environments)
  }
}

// Timeout helper to fail-fast when PostgreSQL is offline instead of hanging TCP connection
async function withDbTimeout<T>(promise: Promise<T>, timeoutMs = 1500): Promise<T> {
  let timer: NodeJS.Timeout;
  const timeoutPromise = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(new Error("DB_TIMEOUT")), timeoutMs);
  });
  try {
    return await Promise.race([promise, timeoutPromise]);
  } finally {
    clearTimeout(timer!);
  }
}

export class UserService {
  /**
   * Find a user by email across PostgreSQL database and demo store fallback
   */
  static async findUserByEmail(email: string): Promise<StoredUser | null> {
    const normalized = email.toLowerCase().trim();

    // 1. Attempt database lookup with fast timeout
    try {
      const dbUser = await withDbTimeout(
        prisma.user.findUnique({
          where: { email: normalized },
        })
      );

      if (dbUser && dbUser.passwordHash) {
        return {
          id: dbUser.id,
          name: dbUser.name,
          email: dbUser.email,
          passwordHash: dbUser.passwordHash,
          role: dbUser.role as Role,
          image: dbUser.image,
          createdAt: dbUser.createdAt,
        };
      }
    } catch {
      // Database not reachable — proceed seamlessly to demo store
    }

    // 2. Check demo user store
    const demoMap = getDemoUserMap();
    const found = demoMap.get(normalized);
    return found ? { ...found } : null;
  }

  /**
   * Register a new user with bcrypt password hashing
   */
  static async createUser(data: {
    name: string;
    email: string;
    password: string;
    role?: Role;
  }): Promise<{ id: string; name: string | null; email: string; role: Role; createdAt: Date }> {
    const normalizedEmail = data.email.toLowerCase().trim();
    const role = data.role || "CUSTOMER";

    // 1. Verify user does not already exist
    const existing = await this.findUserByEmail(normalizedEmail);
    if (existing) {
      throw new DuplicateEmailError();
    }

    // 2. Generate secure bcrypt hash
    const passwordHash = await bcrypt.hash(data.password, 10);

    // 3. Attempt PostgreSQL persistence with fast timeout
    try {
      const dbUser = await withDbTimeout(
        prisma.user.create({
          data: {
            name: data.name.trim(),
            email: normalizedEmail,
            passwordHash,
            role,
          },
          select: {
            id: true,
            name: true,
            email: true,
            role: true,
            createdAt: true,
          },
        })
      );

      // Send welcome transactional email (non-blocking)
      EmailService.sendWelcomeEmail({
        name: dbUser.name || "Customer",
        email: dbUser.email,
      }).catch(() => {});

      return {
        id: dbUser.id,
        name: dbUser.name,
        email: dbUser.email,
        role: dbUser.role as Role,
        createdAt: dbUser.createdAt,
      };
    } catch (dbErr: any) {
      if (dbErr?.code === "P2002") {
        throw new DuplicateEmailError();
      }
      // If DB is offline, fall through to demo store registration
    }

    // 4. Demo store fallback registration
    const demoMap = getDemoUserMap();
    const newUser: StoredUser = {
      id: `user-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      name: data.name.trim(),
      email: normalizedEmail,
      passwordHash,
      role,
      image: null,
      createdAt: new Date(),
    };

    demoMap.set(normalizedEmail, newUser);
    persistDemoUsers(demoMap);

    // Send welcome transactional email (non-blocking)
    EmailService.sendWelcomeEmail({
      name: newUser.name || "Customer",
      email: newUser.email,
    }).catch(() => {});

    return {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
      role: newUser.role,
      createdAt: newUser.createdAt,
    };
  }

  /**
   * Authenticate credentials against password hash
   */
  static async authenticate(
    email: string,
    plainPassword: string
  ): Promise<{ id: string; name: string | null; email: string; role: Role; image: string | null } | null> {
    const user = await this.findUserByEmail(email);
    if (!user) {
      return null;
    }

    const isValid = await bcrypt.compare(plainPassword, user.passwordHash);
    if (!isValid) {
      return null;
    }

    return {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      image: user.image,
    };
  }
}

