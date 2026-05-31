import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import type { Feedback, FeedbackStatus } from "../../../../lib/api/feedbacks.api";
import { useFeedbacksStore } from "../../../../store/feedbacks.store";
import FeedbackModal from "./FeedbacksModal";
import Loader from "../../../../components/common/Loader";
import {
  getMemberByTelegramId,
  type MemberData,
} from "../../../../lib/api/member.api";

/**
 * UI filter type: "All" + API status values
 * "All" bo'lsa API'ga status yuborilmaydi (undefined)
 */
type StatusFilter = "All" | "Pending" | "Resolved" | "Rejected";

const PAGE_LIMIT = 10;

function mapFilterToApiStatus(filter: StatusFilter): FeedbackStatus | undefined {
  return filter === "All" ? undefined : (filter as FeedbackStatus);
}

/** Cache: telegramId -> MemberData */
type MemberMap = Record<number, MemberData>;

function UserCell({
  telegramId,
  members,
}: {
  telegramId?: number;
  members: MemberMap;
}) {
  if (!telegramId) return <span className="opacity-70">Unknown</span>;

  const m = members[telegramId];
  return (
    <span className="font-medium text-slate-900 dark:text-white">
      {m?.fullName?.trim() || `TG #${telegramId}`}
    </span>
  );
}

/* ======================
   Category Styles
====================== */
const categoryStyles: Record<
  string,
  { dot: string; pill: string; text: string; glow: string }
> = {
  LowQuality: {
    dot: "bg-rose-400",
    pill: "bg-gradient-to-r from-rose-500/25 to-rose-500/5 border-rose-500/30",
    text: "text-rose-700 dark:text-rose-200",
    glow:
      "shadow-[0_0_0_1px_rgba(244,63,94,0.2),0_10px_25px_rgba(244,63,94,0.12)]",
  },
  StaffBehavior: {
    dot: "bg-amber-400",
    pill: "bg-gradient-to-r from-amber-500/25 to-amber-500/5 border-amber-500/30",
    text: "text-amber-700 dark:text-amber-200",
    glow:
      "shadow-[0_0_0_1px_rgba(245,158,11,0.2),0_10px_25px_rgba(245,158,11,0.12)]",
  },
  Satisfied: {
    dot: "bg-teal-400",
    pill: "bg-gradient-to-r from-teal-500/25 to-teal-500/5 border-teal-500/30",
    text: "text-teal-700 dark:text-teal-200",
    glow:
      "shadow-[0_0_0_1px_rgba(45,212,191,0.2),0_10px_25px_rgba(45,212,191,0.12)]",
  },
  HighPrices: {
    dot: "bg-blue-400",
    pill: "bg-gradient-to-r from-blue-500/25 to-blue-500/5 border-blue-500/30",
    text: "text-blue-700 dark:text-blue-200",
    glow:
      "shadow-[0_0_0_1px_rgba(59,130,246,0.2),0_10px_25px_rgba(59,130,246,0.12)]",
  },
  Other: {
    dot: "bg-violet-400",
    pill: "bg-gradient-to-r from-violet-500/25 to-violet-500/5 border-violet-500/30",
    text: "text-violet-700 dark:text-violet-200",
    glow:
      "shadow-[0_0_0_1px_rgba(139,92,246,0.2),0_10px_25px_rgba(139,92,246,0.12)]",
  },
};

function prettify(text: string) {
  return String(text ?? "").replace(/([a-z])([A-Z])/g, "$1 $2");
}

function CategoryBadge({ type }: { type: string }) {
  const s =
    categoryStyles[type] ??
    ({
      dot: "bg-slate-400",
      pill: "bg-gradient-to-r from-slate-500/20 to-slate-500/5 border-slate-500/30",
      text: "text-slate-700 dark:text-slate-200",
      glow: "shadow-[0_0_0_1px_rgba(148,163,184,0.15)]",
    } as const);

  return (
    <span
      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border ${s.pill} ${s.glow}`}
    >
      <span className={`h-2.5 w-2.5 rounded-full ${s.dot}`} />
      <span className={`text-xs font-semibold tracking-wide ${s.text}`}>
        {prettify(type)}
      </span>
    </span>
  );
}

/* ======================
   Status styles
====================== */
const statusStyles: Record<
  FeedbackStatus,
  { text: string; ring: string; bg: string }
> = {
  Pending: {
    text: "text-yellow-700 dark:text-yellow-300",
    ring: "focus:ring-yellow-500/30",
    bg: "bg-yellow-500/10 border-yellow-500/30",
  },
  Resolved: {
    text: "text-emerald-700 dark:text-emerald-300",
    ring: "focus:ring-emerald-500/30",
    bg: "bg-emerald-500/10 border-emerald-500/30",
  },
  Rejected: {
    text: "text-red-700 dark:text-red-300",
    ring: "focus:ring-red-500/30",
    bg: "bg-red-500/10 border-red-500/30",
  },
};

const statusFallback = {
  text: "text-slate-800 dark:text-slate-200",
  ring: "focus:ring-slate-500/30",
  bg: "bg-slate-500/10 border-slate-500/30",
};

function normalizeStatus(s: any): FeedbackStatus {
  const v = String(s ?? "").toLowerCase();
  if (v === "resolved") return "Resolved";
  if (v === "rejected") return "Rejected";
  return "Pending";
}

/* ======================
   Table Loader
====================== */
function TableLoaderRow() {
  return (
    <tr>
      <td colSpan={7} className="px-4 py-10">
        <div className="flex items-center justify-center">
          <Loader size="lg" />
        </div>
      </td>
    </tr>
  );
}

/* ======================
   Pagination helper
====================== */
function getPageButtons(page: number, totalPages: number) {
  const pages: (number | "...")[] = [];

  if (totalPages <= 7) {
    for (let i = 1; i <= totalPages; i++) pages.push(i);
    return pages;
  }

  pages.push(1);

  const left = Math.max(2, page - 1);
  const right = Math.min(totalPages - 1, page + 1);

  if (left > 2) pages.push("...");
  for (let i = left; i <= right; i++) pages.push(i);
  if (right < totalPages - 1) pages.push("...");

  pages.push(totalPages);
  return pages;
}

export default function FeedbacksTable() {
  const feedbacks = useFeedbacksStore((s) => s.feedbacks);
  const loading = useFeedbacksStore((s) => s.loading);

  const page = useFeedbacksStore((s) => s.page);
  const limit = useFeedbacksStore((s) => s.limit);
  const total = useFeedbacksStore((s) => s.total);
  const totalPages = useFeedbacksStore((s) => s.totalPages);

  const fetchFeedbacks = useFeedbacksStore((s) => s.fetchFeedbacks);
  const setPage = useFeedbacksStore((s) => s.setPage);
  const changeFeedbackStatus = useFeedbacksStore((s) => s.changeFeedbackStatus);

  const [selected, setSelected] = useState<Feedback | null>(null);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("All");

  const rows: Feedback[] = useMemo(() => feedbacks ?? [], [feedbacks]);

  // ✅ members cache
  const [members, setMembers] = useState<MemberMap>({});

  // first load
  useEffect(() => {
    fetchFeedbacks({
      page: 1,
      limit: PAGE_LIMIT,
      status: mapFilterToApiStatus(statusFilter),
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ✅ rows’dagi telegramId lar bo‘yicha memberlarni cache qilib olish
  useEffect(() => {
    const ids = Array.from(
      new Set(
        rows
          .map((r: any) => r.telegramId)
          .filter((x): x is number => typeof x === "number")
      )
    );

    const missing = ids.filter((id) => !members[id]);
    if (missing.length === 0) return;

    let cancelled = false;

    (async () => {
      const results = await Promise.allSettled(
        missing.map((id) => getMemberByTelegramId(id))
      );

      if (cancelled) return;

      setMembers((prev) => {
        const next = { ...prev };
        results.forEach((res, idx) => {
          const id = missing[idx];
          if (res.status === "fulfilled" && res.value) {
            next[id] = res.value;
          }
        });
        return next;
      });
    })();

    return () => {
      cancelled = true;
    };
    // ⚠️ members ni dependencyga qo‘ymasak ham bo‘ladi, lekin bu yerda
    // rows o‘zgarganda yetadi (cache update bo‘lsa ham qayta fetch qilmaydi).
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rows]);

  const onChangeFilter = async (val: StatusFilter) => {
    setStatusFilter(val);
    setPage(1);

    await fetchFeedbacks({
      page: 1,
      limit: PAGE_LIMIT,
      status: mapFilterToApiStatus(val),
    });
  };

  const onChangeStatus = async (fb: Feedback, next: FeedbackStatus) => {
    const current = normalizeStatus(fb.status);
    if (next === current) return;

    const promise = changeFeedbackStatus(fb._id, next);

    toast.promise(promise, {
      loading: "Updating status...",
      success: `Status updated to ${next}`,
      error: "Failed to update status",
    });

    try {
      await promise;

      // agar filterda turgan bo'lsak va o'zgarib ketsa -> refresh
      const apiStatus = mapFilterToApiStatus(statusFilter);
      if (apiStatus && next !== apiStatus) {
        await fetchFeedbacks({
          page,
          limit: PAGE_LIMIT,
          status: apiStatus,
        });
      }
    } catch {}
  };

  const goToPage = async (p: number) => {
    if (p < 1 || p > (totalPages || 1) || p === page) return;
    setPage(p);

    await fetchFeedbacks({
      page: p,
      limit: PAGE_LIMIT,
      status: mapFilterToApiStatus(statusFilter),
    });
  };

  const pageButtons = useMemo(
    () => getPageButtons(page ?? 1, totalPages ?? 1),
    [page, totalPages]
  );

  const from = total === 0 ? 0 : (page - 1) * limit + 1;
  const to = Math.min(page * limit, total);

  return (
    <div className="overflow-x-auto">
      {/* Filter */}
      <div className="flex items-center justify-between gap-3 mb-4">
        <div className="text-sm font-semibold text-slate-900 dark:text-slate-200">
          Feedbacks
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-600 dark:text-slate-400">
            Status:
          </span>
          <select
            value={statusFilter}
            onChange={(e) => onChangeFilter(e.target.value as StatusFilter)}
            className="
              rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30
              bg-white border border-slate-200 text-slate-800
              dark:bg-slate-900 dark:border-slate-700 dark:text-slate-200
            "
          >
            <option value="All">All</option>
            <option value="Pending">Pending 🟡</option>
            <option value="Resolved">Resolved 🟢</option>
            <option value="Rejected">Rejected 🔴</option>
          </select>
        </div>
      </div>

      <table
        className="
          w-full rounded-xl overflow-hidden border
          bg-white border-slate-200
          dark:bg-slate-900 dark:border-slate-800
        "
      >
        <thead
          className="
            text-sm
            bg-slate-50 text-slate-600
            dark:bg-slate-800 dark:text-gray-400
          "
        >
          <tr>
            <th className="px-4 py-3 text-left w-[200px]">User</th>
            <th className="px-4 py-3 text-left w-[260px]">Branch</th>
            <th className="px-4 py-3 text-left w-[360px]">Message</th>
            <th className="px-4 py-3 text-left w-[160px]">Category</th>
            <th className="px-4 py-3 text-left w-[160px]">Status</th>
            <th className="px-4 py-3 text-left w-[200px]">Created</th>
            <th className="px-4 py-3 text-center w-[140px]">Actions</th>
          </tr>
        </thead>

        <tbody className="text-sm text-slate-800 dark:text-slate-200">
          {loading ? (
            <TableLoaderRow />
          ) : rows.length === 0 ? (
            <tr>
              <td
                colSpan={7}
                className="px-4 py-10 text-center text-slate-500 dark:text-gray-400"
              >
                No feedbacks found
              </td>
            </tr>
          ) : (
            rows.map((fb: any) => {
              const normalized = normalizeStatus(fb.status);
              const s = statusStyles[normalized] ?? statusFallback;

              return (
                <tr
                  key={fb._id}
                  className="
                    border-t transition
                    border-slate-200 hover:bg-slate-50
                    dark:border-slate-800 dark:hover:bg-slate-800
                  "
                >
                  <td className="px-4 py-3">
                    <UserCell telegramId={fb.telegramId} members={members} />
                  </td>

                  <td className="px-4 py-3 text-slate-600 dark:text-gray-300">
                    {fb.branch}
                  </td>

                  <td className="px-4 py-3 max-w-[360px] truncate text-slate-600 dark:text-gray-300">
                    {fb.message}
                  </td>

                  <td className="px-4 py-3">
                    <CategoryBadge type={fb.type} />
                  </td>

                  <td className="px-4 py-3">
                    <select
                      value={normalized}
                      onChange={(e) =>
                        onChangeStatus(fb, e.target.value as FeedbackStatus)
                      }
                      className={`
                        w-[150px] rounded-lg border px-2 py-1.5 text-sm font-semibold
                        bg-white border-slate-200 text-slate-800
                        dark:bg-slate-900 dark:border-slate-700 dark:text-slate-200
                        focus:outline-none focus:ring-2
                        ${s.text} ${s.bg} ${s.ring}
                      `}
                    >
                      <option value="Pending">Pending 🟡</option>
                      <option value="Resolved">Resolved 🟢</option>
                      <option value="Rejected">Rejected 🔴</option>
                    </select>
                  </td>

                  <td className="px-4 py-3 text-slate-500 dark:text-gray-400">
                    {new Date(fb.createdAt).toLocaleString("en-US", {
                      hour12: false,
                    })}
                  </td>

                  <td className="px-4 py-3 text-center">
                    <button
                      onClick={() => setSelected(fb)}
                      className="px-3 py-1 text-sm rounded-md transition bg-indigo-600 hover:bg-indigo-500 text-white"
                    >
                      Batafsil
                    </button>
                  </td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>

      {/* Pagination (center + active highlight) */}
      <div className="mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="text-xs text-slate-600 dark:text-slate-400">
          {loading ? "Loading..." : `Showing ${from}-${to} of ${total}`}
        </div>

        <div className="flex items-center justify-center sm:justify-end gap-2 w-full sm:w-auto">
          <button
            onClick={() => goToPage(page - 1)}
            disabled={loading || page <= 1}
            className="
              px-3 py-1.5 rounded-lg text-sm font-semibold transition
              border border-slate-200 bg-white text-slate-800
              disabled:opacity-50 disabled:cursor-not-allowed
              dark:bg-slate-900 dark:border-slate-700 dark:text-slate-200
              hover:bg-slate-50 dark:hover:bg-slate-800
            "
          >
            Prev
          </button>

          <div className="flex items-center gap-1">
            {pageButtons.map((p, idx) =>
              p === "..." ? (
                <span
                  key={`dots-${idx}`}
                  className="px-2 text-slate-500 dark:text-slate-400"
                >
                  ...
                </span>
              ) : (
                <button
                  key={p}
                  onClick={() => goToPage(p)}
                  disabled={loading}
                  className={`
                    min-w-[40px] px-3 py-1.5 rounded-lg text-sm font-semibold transition
                    border
                    ${
                      p === page
                        ? "bg-indigo-600 text-white border-indigo-600 shadow-[0_8px_20px_rgba(79,70,229,0.25)]"
                        : "bg-white text-slate-800 border-slate-200 hover:bg-slate-50"
                    }
                    disabled:opacity-50 disabled:cursor-not-allowed
                    dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800
                    ${p === page ? "dark:bg-indigo-600 dark:border-indigo-600 dark:text-white" : ""}
                  `}
                >
                  {p}
                </button>
              )
            )}
          </div>

          <button
            onClick={() => goToPage(page + 1)}
            disabled={loading || page >= (totalPages || 1)}
            className="
              px-3 py-1.5 rounded-lg text-sm font-semibold transition
              border border-slate-200 bg-white text-slate-800
              disabled:opacity-50 disabled:cursor-not-allowed
              dark:bg-slate-900 dark:border-slate-700 dark:text-slate-200
              hover:bg-slate-50 dark:hover:bg-slate-800
            "
          >
            Next
          </button>
        </div>
      </div>

      {/* Modal (member fetch modal ichida) */}
      {selected && (
        <FeedbackModal feedback={selected} onClose={() => setSelected(null)} />
      )}
    </div>
  );
}
