import {
  useMutation,
  useQuery,
  type UseMutationOptions,
  type UseQueryOptions,
} from "@tanstack/react-query";
import {
  addServiceRequest,
  enrichRequest,
  mechanics,
  messages,
  reviews,
  serviceRequests,
  users,
  withdrawals,
  type MechanicClient,
  type Message,
  type Review,
  type ServiceRequest,
  type ServiceStatus,
  type User,
  type Withdrawal,
} from "./mock-data";

type QueryOpts<T> = {
  query?: Omit<UseQueryOptions<T, Error, T, readonly unknown[]>, "queryKey" | "queryFn"> & {
    queryKey?: readonly unknown[];
  };
};

type MutationOpts<TData, TError = Error, TVariables = void> = {
  mutation?: UseMutationOptions<TData, TError, TVariables>;
};

function delay<T>(value: T, ms = 300): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

export function getListMechanicsQueryKey() {
  return ["mechanics"] as const;
}

export function getGetClientDashboardQueryKey(userId: number) {
  return ["client-dashboard", userId] as const;
}

export function getGetMechanicDashboardQueryKey(mechanicId: number) {
  return ["mechanic-dashboard", mechanicId] as const;
}

export function getGetServiceRequestQueryKey(id: number) {
  return ["service-request", id] as const;
}

export function getListMessagesQueryKey(requestId: number) {
  return ["messages", requestId] as const;
}

export function getListReviewsQueryKey() {
  return ["reviews"] as const;
}

export function getListWithdrawalsQueryKey(mechanicId: number) {
  return ["withdrawals", mechanicId] as const;
}

export function useListMechanics(options?: QueryOpts<typeof mechanics>) {
  return useQuery({
    queryKey: options?.query?.queryKey ?? getListMechanicsQueryKey(),
    queryFn: () => delay([...mechanics]),
    ...options?.query,
  });
}

export function useLogin(options?: MutationOpts<{ user: Omit<User, "password">; token: string }, Error, { data: { email: string; password: string } }>) {
  return useMutation({
    mutationFn: async ({ data }) => {
      const user = users.find(
        (u) => u.email.toLowerCase() === data.email.toLowerCase() && u.password === data.password,
      );
      if (!user) throw new Error("Invalid credentials");
      const { password: _, ...safe } = user;
      return delay({ user: safe, token: `mock-token-${user.id}` });
    },
    ...options?.mutation,
  });
}

export function useRegister(
  options?: MutationOpts<
    { user: Omit<User, "password">; token: string },
    Error,
    { data: { name: string; email: string; password: string; phone: string; role: User["role"] } }
  >,
) {
  return useMutation({
    mutationFn: async ({ data }) => {
      if (users.some((u) => u.email.toLowerCase() === data.email.toLowerCase())) {
        throw new Error("Email in use");
      }
      const user: User = {
        id: users.length + 1,
        name: data.name,
        email: data.email,
        password: data.password,
        phone: data.phone || null,
        role: data.role,
      };
      users.push(user);
      if (data.role === "mechanic") {
        mechanics.push({
          id: mechanics.length + 1,
          userId: user.id,
          name: user.name,
          phone: user.phone,
          specialization: "General Repairs",
          rating: 5,
          totalJobs: 0,
        });
      }
      const { password: _, ...safe } = user;
      return delay({ user: safe, token: `mock-token-${user.id}` });
    },
    ...options?.mutation,
  });
}

export function useGetClientDashboard(userId: number, options?: QueryOpts<{
  totalRequests: number;
  totalSpent: number;
  activeRequest: ServiceRequest | null;
  recentRequests: ServiceRequest[];
}>) {
  return useQuery({
    queryKey: options?.query?.queryKey ?? getGetClientDashboardQueryKey(userId),
    queryFn: () => {
      const mine = serviceRequests.filter((r) => r.userId === userId).map(enrichRequest);
      const active = mine.find((r) => r.status !== "delivered") ?? null;
      return delay({
        totalRequests: mine.length,
        totalSpent: mine.reduce((s, r) => s + (r.estimatedCost ?? 0), 0),
        activeRequest: active,
        recentRequests: mine.slice(0, 5),
      });
    },
    enabled: !!userId,
    ...options?.query,
  });
}

export function useGetMechanicDashboard(mechanicId: number, options?: QueryOpts<{
  rating: number;
  completedToday: number;
  totalEarnings: number;
  activeRequests: ServiceRequest[];
  pendingRequests: ServiceRequest[];
}>) {
  return useQuery({
    queryKey: options?.query?.queryKey ?? getGetMechanicDashboardQueryKey(mechanicId),
    queryFn: () => {
      const mechanic = mechanics.find((m) => m.id === mechanicId);
      const active = serviceRequests
        .filter((r) => r.mechanicId === mechanicId && r.status !== "delivered" && r.status !== "searching")
        .map(enrichRequest);
      const pending = serviceRequests
        .filter((r) => r.status === "searching")
        .map(enrichRequest);
      return delay({
        rating: mechanic?.rating ?? 5,
        completedToday: 2,
        totalEarnings: 45000,
        activeRequests: active,
        pendingRequests: pending,
      });
    },
    enabled: !!mechanicId,
    ...options?.query,
  });
}

export function useGetServiceRequest(id: number, options?: QueryOpts<ServiceRequest>) {
  return useQuery({
    queryKey: options?.query?.queryKey ?? getGetServiceRequestQueryKey(id),
    queryFn: () => {
      const req = serviceRequests.find((r) => r.id === id);
      if (!req) throw new Error("Not found");
      return delay(enrichRequest(req));
    },
    enabled: !!id,
    ...options?.query,
  });
}

export function useCreateServiceRequest(
  options?: MutationOpts<ServiceRequest, Error, { data: Partial<ServiceRequest> & { userId: number; issueDescription: string } }>,
) {
  return useMutation({
    mutationFn: async ({ data }) =>
      delay(
        addServiceRequest({
          userId: data.userId,
          issueDescription: data.issueDescription,
          locationAddress: data.locationAddress ?? null,
          locationLat: data.locationLat ?? null,
          locationLng: data.locationLng ?? null,
        }),
      ),
    ...options?.mutation,
  });
}

export function useAcceptServiceRequest(
  options?: MutationOpts<
    ServiceRequest,
    Error,
    { id: number; data: { mechanicId: number; estimatedArrival: string } }
  >,
) {
  return useMutation({
    mutationFn: async ({ id, data }) => {
      const idx = serviceRequests.findIndex((r) => r.id === id);
      if (idx === -1) throw new Error("Not found");
      serviceRequests[idx] = {
        ...serviceRequests[idx],
        mechanicId: data.mechanicId,
        status: "accepted",
        estimatedCost: 3000,
        estimatedArrival: data.estimatedArrival,
      };
      return delay(enrichRequest(serviceRequests[idx]));
    },
    ...options?.mutation,
  });
}

export function useUpdateServiceStatus(
  options?: MutationOpts<ServiceRequest, Error, { id: number; data: { status: ServiceStatus } }>,
) {
  return useMutation({
    mutationFn: async ({ id, data }) => {
      const idx = serviceRequests.findIndex((r) => r.id === id);
      if (idx === -1) throw new Error("Not found");
      serviceRequests[idx] = { ...serviceRequests[idx], status: data.status };
      return delay(enrichRequest(serviceRequests[idx]));
    },
    ...options?.mutation,
  });
}

export function useAddDiagnosis(
  options?: MutationOpts<ServiceRequest, Error, { id: number; data: { items: { name: string; price: number }[] } }>,
) {
  return useMutation({
    mutationFn: async ({ id, data }) => {
      const idx = serviceRequests.findIndex((r) => r.id === id);
      if (idx === -1) throw new Error("Not found");
      const total = data.items.reduce((s, i) => s + i.price, 0);
      serviceRequests[idx] = {
        ...serviceRequests[idx],
        diagnosisItems: JSON.stringify(data.items),
        estimatedCost: total,
        status: "repairing",
      };
      return delay(enrichRequest(serviceRequests[idx]));
    },
    ...options?.mutation,
  });
}

export function useSubmitPayment(
  options?: MutationOpts<
    ServiceRequest,
    Error,
    { id: number; data: { method: string; transactionId: string | null; accountNumber: string | null } }
  >,
) {
  return useMutation({
    mutationFn: async ({ id }) => {
      const idx = serviceRequests.findIndex((r) => r.id === id);
      if (idx === -1) throw new Error("Not found");
      serviceRequests[idx] = {
        ...serviceRequests[idx],
        status: "delivered",
        paymentStatus: "paid",
        paymentMethod: "cash",
        paidAt: new Date().toISOString(),
      };
      return delay(enrichRequest(serviceRequests[idx]));
    },
    ...options?.mutation,
  });
}

export function useCreateReview(
  options?: MutationOpts<
    Review,
    Error,
    { data: { requestId: number; userId: number; mechanicId: number; rating: number; comment: string | null } }
  >,
) {
  return useMutation({
    mutationFn: async ({ data }) => {
      const user = users.find((u) => u.id === data.userId);
      const mechanic = mechanics.find((m) => m.id === data.mechanicId);
      const review: Review = {
        id: reviews.length + 1,
        ...data,
        createdAt: new Date().toISOString(),
        user: user ? { name: user.name } : undefined,
        mechanic: mechanic ? { name: mechanic.name, specialization: mechanic.specialization } : undefined,
      };
      reviews.unshift(review);
      return delay(review);
    },
    ...options?.mutation,
  });
}

export function useListReviews(_params?: unknown, options?: QueryOpts<Review[]>) {
  return useQuery({
    queryKey: options?.query?.queryKey ?? getListReviewsQueryKey(),
    queryFn: () => delay([...reviews]),
    ...options?.query,
  });
}

export function useListMessages(requestId: number, options?: QueryOpts<Message[]>) {
  return useQuery({
    queryKey: options?.query?.queryKey ?? getListMessagesQueryKey(requestId),
    queryFn: () => delay(messages.filter((m) => m.requestId === requestId)),
    enabled: !!requestId,
    ...options?.query,
  });
}

export function useSendMessage(
  options?: MutationOpts<Message, Error, { requestId: number; data: { senderId: number; content: string } }>,
) {
  return useMutation({
    mutationFn: async ({ requestId, data }) => {
      const msg: Message = {
        id: messages.length + 1,
        requestId,
        senderId: data.senderId,
        content: data.content,
        createdAt: new Date().toISOString(),
      };
      messages.push(msg);
      return delay(msg);
    },
    ...options?.mutation,
  });
}

export function useGetMechanicClients(mechanicId: number, options?: QueryOpts<MechanicClient[]>) {
  return useQuery({
    queryKey: ["mechanic-clients", mechanicId],
    queryFn: () =>
      delay([
        {
          userId: 1,
          name: "Ahmed Khan",
          email: "ahmed@example.com",
          phone: "+92-300-1111111",
          totalJobs: 3,
          lastServiceAt: new Date().toISOString(),
        },
      ]),
    enabled: !!mechanicId,
    ...options?.query,
  });
}

export function useListWithdrawals(mechanicId: number, options?: QueryOpts<Withdrawal[]>) {
  return useQuery({
    queryKey: options?.query?.queryKey ?? getListWithdrawalsQueryKey(mechanicId),
    queryFn: () => delay(withdrawals.filter((w) => w.mechanicId === mechanicId)),
    enabled: !!mechanicId,
    ...options?.query,
  });
}

export function useRequestWithdrawal(
  options?: MutationOpts<
    Withdrawal,
    Error,
    { mechanicId: number; data: { amount: number; method: string; accountNumber: string; note: string | null } }
  >,
) {
  return useMutation({
    mutationFn: async ({ mechanicId, data }) => {
      const w: Withdrawal = {
        id: withdrawals.length + 1,
        mechanicId,
        amount: data.amount,
        method: data.method,
        accountNumber: data.accountNumber,
        note: data.note,
        status: "pending",
        createdAt: new Date().toISOString(),
        requestedAt: new Date().toISOString(),
      };
      withdrawals.unshift(w);
      return delay(w);
    },
    ...options?.mutation,
  });
}
