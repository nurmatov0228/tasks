import { useEffect, useMemo } from "react";
import FeedbacksTable from "./FeedbacksTable";
import { useFeedbacksStore } from "../../../../store/feedbacks.store";

const FeedbacksPage = () => {
  const fetchFeedbacks = useFeedbacksStore((s) => s.fetchFeedbacks);
  const feedbacks = useFeedbacksStore((s) => s.feedbacks); // ✅ groups emas
  const loading = useFeedbacksStore((s) => s.loading);

  useEffect(() => {
    fetchFeedbacks({ page: 1, limit: 10 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const totalFeedbacks = useMemo(() => (feedbacks ?? []).length, [feedbacks]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
              Feedbacks
            </h1>

            <span
              className="
                inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-semibold
                bg-slate-50 text-slate-700
                dark:bg-white/10 dark:text-slate-200
              "
            >
              {loading ? (
                <span className="text-slate-500 dark:text-slate-400">
                  Loading...
                </span>
              ) : totalFeedbacks > 0 ? (
                <>
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  {totalFeedbacks}
                </>
              ) : (
                <>
                  <span className="h-2 w-2 rounded-full bg-slate-400" />
                  No messages
                </>
              )}
            </span>
          </div>

          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Review feedbacks, update status, and filter by type or status.
          </p>
        </div>

        <div
          className="
            rounded-2xl px-4 py-3
            bg-white/70 backdrop-blur
            dark:bg-slate-900/50
          "
        >
          <div className="text-xs text-slate-500 dark:text-slate-400">Tip</div>
          <div className="text-sm font-semibold text-slate-800 dark:text-slate-200">
            Use Status filter to quickly find pending items 🟡
          </div>
        </div>
      </div>

      <div className="rounded-3xl p-4 sm:p-6 bg-transparent shadow-none">
        <FeedbacksTable />
      </div>
    </div>
  );
};

export default FeedbacksPage;
