import { http } from "./http";

/* =======================
   Types
======================= */

export type FeedbackStatus = "Pending" | "Resolved" | "Rejected";

export type Feedback = {
  _id: string;
  telegramId: number;
  branch: string;
  message: string;
  type: string;
  status: FeedbackStatus;
  imageUrls: string[];
  createdAt: string;
};

export type FeedbacksQuery = {
  period?: string; // "Last_week" | "All" etc
  type?: string; // "All" or specific type
  status?: FeedbackStatus; // undefined => All (paramsga kirmaydi)
  sort?: string; // "createdAt" | "-createdAt"
  page?: number;
  limit?: number;
};

export type FeedbacksResponse = {
  data: Feedback[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
};

export type UpdateFeedbackPayload = {
  _id: string;
  status: FeedbackStatus;
};

export type UpdateFeedbackResponse = {
  success?: boolean;
  message?: string;
  data?: unknown;
};

/* =======================
   API
======================= */

export const getFeedbacks = async (
  query: FeedbacksQuery = {}
): Promise<FeedbacksResponse> => {
  const params: Record<string, any> = {
    period: query.period ?? "Last_week",
    sort: query.sort ?? "createdAt",
    page: query.page ?? 1,
    limit: query.limit ?? 10,
  };

  if (query.type && query.type !== "All") params.type = query.type;
  if (query.status !== undefined) params.status = query.status;

  const { data } = await http.get<FeedbacksResponse>("/admin/feedbacks", { params });

  // ✅ Normalize (backend ba’zan meta yoki data’ni boshqacha yuborsa ham)
  return {
    data: data?.data ?? [],
    meta: data?.meta ?? {
      page: params.page,
      limit: params.limit,
      total: 0,
      totalPages: 1,
    },
  };
};

export const updateFeedback = async (
  payload: UpdateFeedbackPayload
): Promise<UpdateFeedbackResponse> => {
  const { data } = await http.post<UpdateFeedbackResponse>(
    "/admin/feedbacks/update",
    payload
  );
  return data;
};
