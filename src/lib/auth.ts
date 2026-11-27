import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { UserService } from "@/services/user.service";
import { Role } from "@/types";

export const authOptions: NextAuthOptions = {
  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },
  pages: {
    signIn: "/login",
    error: "/login",
  },
  providers: [
    CredentialsProvider({
      name: "Botanical Credentials",
      credentials: {
        email: { label: "Email", type: "email", placeholder: "you@verdelle.botanical" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error("Please enter both email and password.");
        }

        const email = credentials.email.toLowerCase().trim();

        const user = await UserService.authenticate(email, credentials.password);
        if (!user) {
          throw new Error("Invalid email or password credentials.");
        }

        return {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role as Role,
          image: user.image,
        };
      },
    }),
  ],
  callbacks: {
    async redirect({ url, baseUrl }) {
      // 1. Reject protocol-relative or backslash-based URLs (e.g. //evil.com, /\evil.com, \\evil.com)
      if (
        url.startsWith("//") ||
        url.startsWith("/\\") ||
        url.startsWith("\\\\") ||
        url.startsWith("\\")
      ) {
        return baseUrl;
      }

      // 2. Reject dangerous schemes
      const lower = url.trim().toLowerCase();
      if (
        lower.startsWith("javascript:") ||
        lower.startsWith("data:") ||
        lower.startsWith("vbscript:")
      ) {
        return baseUrl;
      }

      try {
        const parsedBase = new URL(baseUrl);
        const parsedUrl = new URL(url, baseUrl);

        // 3. Reject external origins
        if (parsedUrl.origin !== parsedBase.origin) {
          return baseUrl;
        }

        // 4. Validate using the parsed URL's pathname (prevents auth redirect loops)
        const pathname = parsedUrl.pathname.toLowerCase();
        if (
          pathname === "/login" ||
          pathname.startsWith("/login/") ||
          pathname === "/register" ||
          pathname.startsWith("/register/") ||
          pathname === "/api/auth" ||
          pathname.startsWith("/api/auth/")
        ) {
          return baseUrl;
        }

        // 5. Preserve valid internal route with query parameters and hash
        return parsedUrl.toString();
      } catch {
        // Malformed URL safely falls back to baseUrl
        return baseUrl;
      }
    },
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        // @ts-expect-error role is on custom user
        token.role = user.role;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        // @ts-expect-error custom user id
        session.user.id = token.id as string;
        // @ts-expect-error custom user role
        session.user.role = token.role as Role;
      }
      return session;
    },
  },
  secret: process.env.NEXTAUTH_SECRET || "verdelle_ultra_secure_jwt_secret_key_change_in_production_32chars",
};

export default authOptions;
