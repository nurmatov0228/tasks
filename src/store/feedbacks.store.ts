import { create } from "zustand";
import {
  getFeedbacks,
  updateFeedback,
  type Feedback,
  type FeedbackStatus,
  type FeedbacksQuery,
} from "../lib/api/feedbacks.api";

type FeedbacksState = {
  feedbacks: Feedback[];
  loading: boolean;

  // meta
  page: number;
  limit: number;
  total: number;
  totalPages: number;

  // filters
  period: string;
  type: string;
  status?: FeedbackStatus; // All => undefined
  sort: string;

  fetchFeedbacks: (override?: Partial<FeedbacksQuery>) => Promise<void>;
  setPage: (page: number) => void;

  changeFeedbackStatus: (feedbackId: string, status: FeedbackStatus) => Promise<void>;
};

export const useFeedbacksStore = create<FeedbacksState>((set, get) => ({
  feedbacks: [],
  loading: false,

  page: 1,
  limit: 10,
  total: 0,
  totalPages: 1,

  period: "",
  type: "All",
  status: undefined,
  sort: "createdAt",

  setPage: (page) => set({ page }),

  fetchFeedbacks: async (override = {}) => {
    // state sync
    if ("page" in override && override.page !== undefined) set({ page: override.page });
    if ("limit" in override && override.limit !== undefined) set({ limit: override.limit });
    if ("period" in override) set({ period: override.period ?? "" });
    if ("type" in override) set({ type: override.type ?? "All" });
    if ("status" in override) set({ status: override.status });
    if ("sort" in override) set({ sort: override.sort ?? "createdAt" });

    const s = get();

    set({ loading: true });
    try {
      const res = await getFeedbacks({
        period: s.period,
        type: s.type,
        status: s.status,
        sort: s.sort,
        page: s.page,
        limit: s.limit,
      });

      set({
        feedbacks: res.data ?? [],
        page: res.meta?.page ?? s.page,
        limit: res.meta?.limit ?? s.limit,
        total: res.meta?.total ?? 0,
        totalPages: res.meta?.totalPages ?? 1,
      });
    } catch (error) {
      console.error("Failed to fetch feedbacks:", error);
      set({ feedbacks: [], total: 0, totalPages: 1 });
    } finally {
      set({ loading: false });
    }
  },

  changeFeedbackStatus: async (feedbackId, status) => {
    const prev = get().feedbacks;

    // optimistic update
    set({
      feedbacks: prev.map((f) => (f._id === feedbackId ? { ...f, status } : f)),
    });

    try {
      await updateFeedback({ _id: feedbackId, status });
    } catch (error) {
      console.error("Failed to update feedback:", error);
      set({ feedbacks: prev }); // rollback
      throw error;
    }
  },
}));
