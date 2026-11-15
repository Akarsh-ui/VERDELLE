export type Role = "CUSTOMER" | "STAFF" | "ADMIN";

export type SunlightRequirement = "LOW_LIGHT" | "INDIRECT" | "BRIGHT_INDIRECT" | "DIRECT";
export type MaintenanceDifficulty = "EASY" | "MODERATE" | "EXPERT";
export type PlantSize = "SMALL" | "MEDIUM" | "LARGE" | "EXTRA_LARGE";
export type OrderStatus = "PENDING" | "CONFIRMED" | "PROCESSING" | "SHIPPED" | "DELIVERED" | "CANCELLED";
export type PaymentStatus = "PENDING" | "PAID" | "FAILED" | "REFUNDED";
export type TaskType = "WATER" | "FERTILIZE" | "REPOT" | "PRUNE" | "MIST";

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  image: string | null;
  createdAt: Date;
  updatedAt: Date;
  _count?: {
    plants: number;
  };
}

export interface PlantImage {
  id: string;
  plantId: string;
  url: string;
  altText: string | null;
  isPrimary: boolean;
  order: number;
}

export interface PlantCareGuide {
  id: string;
  plantId: string;
  sunlightText: string;
  wateringFrequencyDays: number;
  wateringInstructions: string;
  fertilizingFrequencyWeeks: number;
  fertilizingInstructions: string;
  soilType: string;
  temperatureRange: string;
  humidityRequirements: string;
  toxicityInfo: string;
  repottingFrequencyMonths: number;
  commonProblems: string;
}

export interface Plant {
  id: string;
  name: string;
  botanicalName: string;
  slug: string;
  description: string;
  price: number;
  discountPrice?: number | null;
  stock: number;
  sku: string;
  sunlight: SunlightRequirement;
  difficulty: MaintenanceDifficulty;
  isPetFriendly: boolean;
  isAirPurifying: boolean;
  size: PlantSize;
  heightCm: number;
  potDiameterCm: number;
  has3DModel: boolean;
  model3DUrl?: string | null;
  modelType?: string | null; // e.g. "monstera" | "snake" | "fiddle" | "custom"
  isFeatured: boolean;
  isBestSeller: boolean;
  categoryId: string;
  category?: Category;
  images: PlantImage[];
  careGuide?: PlantCareGuide | null;
  rating: number;
  reviewsCount: number;
  suitablePlacements: string[]; // ["Bedroom", "Living Room", "Balcony", "Garden", "Office"]
  createdAt: Date;
  updatedAt: Date;
}

export interface CartItem {
  id: string;
  plantId: string;
  plant: Plant;
  quantity: number;
  selectedPotColor?: string;
}

export interface WishlistItem {
  id: string;
  userId: string;
  plantId: string;
  plant: Plant;
  createdAt: Date;
}

export interface Address {
  id: string;
  userId: string;
  fullName: string;
  phone: string;
  street: string;
  apartment?: string | null;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  isDefault: boolean;
}

export interface OrderItem {
  id: string;
  orderId: string;
  plantId: string;
  plant: Plant;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

export interface Order {
  id: string;
  orderNumber: string;
  userId: string;
  status: OrderStatus;
  subtotal: number;
  shippingFee: number;
  tax: number;
  total: number;
  deliveryOption: "STANDARD" | "EXPRESS";
  address: Address;
  items: OrderItem[];
  payment?: Payment | null;
  shipment?: Shipment | null;
  statusHistory: OrderStatusHistory[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Payment {
  id: string;
  orderId: string;
  razorpayOrderId?: string | null;
  razorpayPaymentId?: string | null;
  razorpaySignature?: string | null;
  amount: number;
  currency: string;
  status: PaymentStatus;
  paymentMethod?: string | null;
  createdAt: Date;
}

export interface Shipment {
  id: string;
  orderId: string;
  trackingNumber: string;
  carrier: string;
  estimatedDelivery: Date;
  status: "LABEL_CREATED" | "IN_TRANSIT" | "OUT_FOR_DELIVERY" | "DELIVERED";
  statusUpdates: { time: string; status: string; description: string }[];
}

export interface OrderStatusHistory {
  id: string;
  orderId: string;
  status: OrderStatus;
  note?: string | null;
  createdAt: Date;
}

export interface Review {
  id: string;
  plantId: string;
  userId: string;
  user: {
    name: string | null;
    image: string | null;
  };
  rating: number;
  comment: string;
  createdAt: Date;
}

export interface UserPlant {
  id: string;
  userId: string;
  plantId: string;
  plant: Plant;
  nickname: string;
  location: string;
  acquiredDate: Date;
  healthStatus: "THRIVING" | "HEALTHY" | "NEEDS_ATTENTION";
  lastWateredDate?: Date | null;
  lastFertilizedDate?: Date | null;
  lastRepottedDate?: Date | null;
  nextWaterDate: Date;
  nextFertilizeDate: Date;
  nextRepotDate: Date;
  notes?: string | null;
  photos: { id: string; url: string; date: string }[];
  tasks: CareTask[];
}

export interface CareTask {
  id: string;
  userPlantId: string;
  type: TaskType;
  dueDate: Date;
  isCompleted: boolean;
  completedAt?: Date | null;
  notes?: string | null;
}

export interface CareLog {
  id: string;
  userPlantId: string;
  taskType: TaskType;
  performedAt: Date;
  notes?: string | null;
}

export interface PlantFinderQuestionnaire {
  placement: "Bedroom" | "Living Room" | "Balcony" | "Garden" | "Office";
  sunlight: "low" | "indirect" | "direct";
  maintenance: "beginner" | "intermediate" | "advanced";
  budget: number; // Max budget in INR
  hasPets: boolean;
}

export interface PlantFinderResult {
  plant: Plant;
  matchScore: number;
  matchReasons: string[];
}

