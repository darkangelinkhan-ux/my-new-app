export type UserRole = "client" | "mechanic";

export interface User {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  role: UserRole;
  password: string;
}

export interface Mechanic {
  id: number;
  userId: number;
  name: string;
  phone: string | null;
  specialization: string;
  rating: number;
  totalJobs: number;
}

export type ServiceStatus =
  | "searching"
  | "accepted"
  | "coming"
  | "towed"
  | "diagnosing"
  | "repairing"
  | "ready"
  | "delivered";

export interface ServiceRequest {
  id: number;
  userId: number;
  mechanicId: number | null;
  issueDescription: string;
  locationAddress: string | null;
  locationLat: number | null;
  locationLng: number | null;
  status: ServiceStatus;
  estimatedCost: number | null;
  estimatedArrival?: string | null;
  diagnosisItems: string | null;
  paymentStatus?: string | null;
  paymentMethod?: string | null;
  paidAt?: string | null;
  createdAt: string;
  user?: Pick<User, "id" | "name" | "phone">;
  mechanic?: Mechanic;
}

export interface Message {
  id: number;
  requestId: number;
  senderId: number;
  content: string;
  createdAt: string;
}

export interface Review {
  id: number;
  requestId: number;
  userId: number;
  mechanicId: number;
  rating: number;
  comment: string | null;
  createdAt: string;
  user?: Pick<User, "name">;
  mechanic?: Pick<Mechanic, "name" | "specialization">;
}

export interface Withdrawal {
  id: number;
  mechanicId: number;
  amount: number;
  method: string;
  accountNumber: string;
  note: string | null;
  status: "pending" | "approved" | "rejected";
  createdAt: string;
  requestedAt?: string;
}

export interface MechanicClient {
  userId: number;
  name: string;
  email: string;
  phone: string | null;
  totalJobs: number;
  lastServiceAt: string;
}

const now = () => new Date().toISOString();

export const users: User[] = [
  {
    id: 1,
    name: "Ahmed Khan",
    email: "ahmed@example.com",
    password: "password123",
    phone: "+92-300-1111111",
    role: "client",
  },
  {
    id: 2,
    name: "Usman Ali",
    email: "usman@example.com",
    password: "password123",
    phone: "+92-300-2222222",
    role: "mechanic",
  },
];

export const mechanics: Mechanic[] = [
  {
    id: 1,
    userId: 2,
    name: "Usman Ali",
    phone: "+92-300-2222222",
    specialization: "Engine & Electrical",
    rating: 4.9,
    totalJobs: 128,
  },
];

export let serviceRequests: ServiceRequest[] = [
  {
    id: 1,
    userId: 1,
    mechanicId: 1,
    issueDescription: "Battery jump-start",
    locationAddress: "DHA Phase 5, Karachi",
    locationLat: 24.8,
    locationLng: 67.0,
    status: "coming",
    estimatedCost: 2500,
    estimatedArrival: "15-20 min",
    diagnosisItems: null,
    paymentStatus: null,
    createdAt: now(),
  },
];

export let messages: Message[] = [
  {
    id: 1,
    requestId: 1,
    senderId: 2,
    content: "On my way, ETA 15 minutes.",
    createdAt: now(),
  },
];

export let reviews: Review[] = [
  {
    id: 1,
    requestId: 0,
    userId: 1,
    mechanicId: 1,
    rating: 5,
    comment: "Fast and professional service!",
    createdAt: now(),
    user: { name: "Ahmed Khan" },
    mechanic: { name: "Usman Ali", specialization: "Engine & Electrical" },
  },
];

export let withdrawals: Withdrawal[] = [];

let nextRequestId = 2;
let nextMessageId = 2;
let nextReviewId = 2;
let nextWithdrawalId = 1;

export function enrichRequest(req: ServiceRequest): ServiceRequest {
  const user = users.find((u) => u.id === req.userId);
  const mechanic = req.mechanicId
    ? mechanics.find((m) => m.id === req.mechanicId)
    : undefined;
  return {
    ...req,
    user: user ? { id: user.id, name: user.name, phone: user.phone } : undefined,
    mechanic,
  };
}

export function addServiceRequest(
  data: Omit<ServiceRequest, "id" | "status" | "createdAt" | "mechanicId" | "estimatedCost" | "diagnosisItems">,
): ServiceRequest {
  const req: ServiceRequest = {
    ...data,
    id: nextRequestId++,
    mechanicId: null,
    status: "searching",
    estimatedCost: null,
    diagnosisItems: null,
    createdAt: now(),
  };
  serviceRequests.unshift(req);
  return enrichRequest(req);
}
