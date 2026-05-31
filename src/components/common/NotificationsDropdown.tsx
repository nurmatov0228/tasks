import { Bell, CheckCheck, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { createPortal } from "react-dom";
import { useNotificationsStore } from "../../store/notifications.store";

const ANIM_MS = 260;

function timeAgo(iso: string) {
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

function useOutsideClose<T extends HTMLElement>(
  isOpen: boolean,
  onClose: () => void
) {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) onClose();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);

    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [isOpen, onClose]);

  return ref;
}

function Portal({ children }: { children: React.ReactNode }) {
  if (typeof window === "undefined") return null;
  return createPortal(children, document.body);
}

export default function NotificationsDropdown() {
  const { t } = useTranslation();

  const [open, setOpen] = useState(false);
  const [leavingId, setLeavingId] = useState<string | null>(null);

  const {
    notifications,
    unreadCount,
    loading,
    fetchNotifications,
    markAsRead,
    markAllAsRead,
  } = useNotificationsStore();

  // preload count
  useEffect(() => {
    fetchNotifications().catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const panelRef = useOutsideClose<HTMLDivElement>(open, () => setOpen(false));

  // fetch when opening (fresh)
  useEffect(() => {
    if (open) fetchNotifications();
  }, [open, fetchNotifications]);

  const unreadNotifications = useMemo(() => {
    return notifications
      .filter((n) => !n.isRead)
      .sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt));
  }, [notifications]);

  const iconBtn =
    "p-2 rounded-xl transition-colors cursor-pointer " +
    "hover:bg-slate-100 dark:hover:bg-white/10 " +
    "text-slate-600 dark:text-slate-300 " +
    "hover:text-slate-900 dark:hover:text-white";

  const readWithSlide = (id: string) => {
    if (leavingId) return;
    setLeavingId(id);

    window.setTimeout(async () => {
      try {
        await markAsRead(id);
      } finally {
        setLeavingId(null);
      }
    }, ANIM_MS);
  };

  return (
    <div className="relative">
      {/* ✅ Bell + Badge */}
      <button
        onClick={() => setOpen((v) => !v)}
        className={`relative ${iconBtn}`}
        aria-label="Notifications"
        aria-expanded={open}
        type="button"
      >
        <Bell size={20} />

        {!!unreadCount && (
          <span
            className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full
            bg-red-500 text-white text-[10px] leading-[18px] text-center font-semibold"
          >
            {unreadCount > 99 ? "99+" : unreadCount}
          </span>
        )}
      </button>

      {/* ✅ PORTAL dropdown (always above other portal menus) */}
      {open && (
        <Portal>
          <>
            {/* click-catcher */}
            <div
              className="fixed inset-0 z-[9998] cursor-pointer"
              onClick={() => setOpen(false)}
              aria-hidden="true"
            />

            <div
              ref={panelRef}
              className="
                fixed right-4 top-16
                w-[380px] max-w-[calc(100vw-2rem)]
                rounded-2xl bg-white dark:bg-[#0B1220]
                border border-slate-200 dark:border-gray-700
                shadow-2xl overflow-hidden
                z-[10000]
              "
              role="dialog"
              aria-label="Notifications panel"
            >
              {/* Header */}
              <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200 dark:border-gray-700">
                <div>
                  <p className="font-semibold text-sm text-slate-900 dark:text-white">
                    {t("Topbar.Notifications") || "Notifications"}
                  </p>
                  <p className="text-xs text-slate-500">
                    {unreadCount} {t("Topbar.Unread") || "unread"}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={markAllAsRead}
                    disabled={loading || unreadCount === 0}
                    type="button"
                    className="
                      text-xs flex items-center gap-1
                      text-blue-600 dark:text-blue-300
                      cursor-pointer
                      disabled:opacity-50 disabled:cursor-not-allowed
                    "
                  >
                    <CheckCheck size={14} />
                    {t("Topbar.MarkAllRead") || "Mark all"}
                  </button>

                  <button
                    onClick={() => setOpen(false)}
                    type="button"
                    className="
                      p-2 rounded-xl cursor-pointer
                      hover:bg-slate-100 dark:hover:bg-white/10
                      transition text-slate-600 dark:text-slate-300
                    "
                    aria-label="Close notifications"
                  >
                    <X size={16} />
                  </button>
                </div>
              </div>

              {/* List */}
              <div className="max-h-[360px] overflow-auto">
                {loading && (
                  <div className="p-4 text-sm text-slate-500">
                    {t("Topbar.Loading") || "Loading..."}
                  </div>
                )}

                {!loading && unreadNotifications.length === 0 && (
                  <div className="p-6 text-sm text-slate-500">
                    {t("Topbar.NoUnreadNotifications") ||
                      "No unread notifications"}
                  </div>
                )}

                {!loading && unreadNotifications.length > 0 && (
                  <ul className="divide-y divide-slate-100 dark:divide-white/10">
                    {unreadNotifications.map((n) => {
                      const leaving = leavingId === n._id;

                      return (
                        <li
                          key={n._id}
                          className={[
                            "transition-all duration-300 ease-out",
                            leaving
                              ? "translate-x-10 opacity-0 max-h-0"
                              : "translate-x-0 opacity-100 max-h-40",
                          ].join(" ")}
                        >
                          <button
                            onClick={() => readWithSlide(n._id)}
                            disabled={!!leavingId}
                            type="button"
                            className="
                              w-full text-left px-4 py-3 flex gap-3 transition
                              hover:bg-slate-50 dark:hover:bg-white/5
                              cursor-pointer
                              disabled:cursor-not-allowed
                            "
                          >
                            <span className="mt-1 h-2.5 w-2.5 rounded-full bg-blue-600 flex-shrink-0" />

                            <div className="flex-1 min-w-0">
                              <div className="flex justify-between gap-2">
                                <p className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                                  {n.title}
                                </p>
                                <span className="text-[11px] text-slate-500 flex-shrink-0">
                                  {timeAgo(n.createdAt)}
                                </span>
                              </div>

                              <p className="text-sm text-slate-600 dark:text-slate-300 line-clamp-2">
                                {n.message}
                              </p>
                            </div>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>

              {/* Footer */}
              <div className="px-4 py-3 border-t border-slate-200 dark:border-gray-700 flex items-center justify-between">
                <button
                  onClick={() => setOpen(false)}
                  type="button"
                  className="
                    text-xs cursor-pointer
                    text-slate-600 hover:text-slate-900
                    dark:text-slate-300 dark:hover:text-white
                  "
                >
                  {t("Topbar.Close") || "Close"}
                </button>

                <a
                  href="/admin/notifications"
                  className="
                    text-xs font-semibold cursor-pointer
                    text-blue-600 hover:text-blue-700
                    dark:text-blue-300 dark:hover:text-blue-200
                  "
                >
                  {t("Topbar.ViewAll") || "View all"}
                </a>
              </div>
            </div>
          </>
        </Portal>
      )}
    </div>
  );
}
