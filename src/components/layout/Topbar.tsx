import { LogOut, Moon, Sun } from "lucide-react";
import { useUIStore } from "../../store/ui.store";
import { useAuthStore } from "../../features/auth/store/auth.store";
import { useThemeStore } from "../../store/theme.store";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "../common/LanguageSwitcher";
import NotificationsDropdown from "../common/NotificationsDropdown";
import { createPortal } from "react-dom";

function Portal({ children }: { children: React.ReactNode }) {
  if (typeof window === "undefined") return null;
  return createPortal(children, document.body);
}

export default function Topbar() {
  const { t } = useTranslation();
  const toggleSidebar = useUIStore((s) => s.toggleSidebar);
  const logout = useAuthStore((s) => s.logout);

  const theme = useThemeStore((s) => s.theme);
  const toggleTheme = useThemeStore((s) => s.toggleTheme);

  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const modalRef = useRef<HTMLDivElement | null>(null);

  const iconBtn =
    "p-2 rounded-xl transition-colors cursor-pointer " +
    "hover:bg-slate-100 dark:hover:bg-white/10 " +
    "text-slate-600 dark:text-slate-300 " +
    "hover:text-slate-900 dark:hover:text-white";

  const confirmLogout = () => {
    logout();
    setShowLogoutModal(false);
  };

  // ✅ close on ESC + prevent scroll
  useEffect(() => {
    if (!showLogoutModal) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShowLogoutModal(false);
    };

    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // focus modal
    window.setTimeout(() => modalRef.current?.focus(), 0);

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [showLogoutModal]);

  return (
    <header className="h-14 bg-white/80 dark:bg-gray-800/80 backdrop-blur border-b border-slate-200 dark:border-gray-700 flex items-center px-4">
      <button
        onClick={toggleSidebar}
        className="md:hidden p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-white/10 cursor-pointer"
        aria-label="Toggle sidebar"
        type="button"
      >
        ≡
      </button>

      <div className="ml-auto flex items-center gap-2">
        <LanguageSwitcher />

        {/* Theme (✅ animated) */}
        <button
          onClick={toggleTheme}
          className={`${iconBtn} relative overflow-hidden`}
          aria-label="Toggle theme"
          type="button"
        >
          <span
            className={`
              absolute inset-0 flex items-center justify-center
              transition-all duration-500 ease-in-out
              ${theme === "dark"
                ? "opacity-100 rotate-0 scale-100"
                : "opacity-0 -rotate-90 scale-50"}
            `}
          >
            <Sun size={20} />
          </span>

          <span
            className={`
              absolute inset-0 flex items-center justify-center
              transition-all duration-500 ease-in-out
              ${theme === "light"
                ? "opacity-100 rotate-0 scale-100"
                : "opacity-0 rotate-90 scale-50"}
            `}
          >
            <Moon size={20} />
          </span>

          {/* invisible placeholder to keep size */}
          <span className="opacity-0">
            <Sun size={20} />
          </span>
        </button>

        {/* Notifications */}
        <NotificationsDropdown />

        {/* Logout */}
        <button
          onClick={() => setShowLogoutModal(true)}
          type="button"
          className="
            flex items-center gap-1 px-2 py-2 rounded-xl transition-colors cursor-pointer
            text-red-600 hover:bg-red-50 hover:text-red-700
            dark:text-red-400 dark:hover:bg-red-500/10 dark:hover:text-red-300
          "
        >
          <LogOut size={16} />
          {t("Topbar.logout")}
        </button>
      </div>

      {/* ✅ Logout modal (Portal + high z-index, above notifications) */}
      {showLogoutModal && (
        <Portal>
          <div
            className="fixed inset-0 z-[11000] flex items-center justify-center"
            role="dialog"
            aria-modal="true"
            aria-label="Logout confirmation"
          >
            {/* Backdrop */}
            <div
              className="absolute inset-0 bg-black/50 cursor-pointer"
              onClick={() => setShowLogoutModal(false)}
              aria-hidden="true"
            />

            {/* Panel */}
            <div
              ref={modalRef}
              tabIndex={-1}
              className="
                relative w-[92vw] max-w-sm rounded-2xl
                bg-white dark:bg-[#111827]
                p-6 shadow-2xl border border-slate-200 dark:border-gray-700
                outline-none
              "
              onClick={(e) => e.stopPropagation()}
            >
              <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
                {t("Topbar.Are you sure?")}
              </h2>

              <p className="text-sm text-slate-600 dark:text-gray-400 mb-6">
                {t("Topbar.Do you really want to logout?")}
              </p>

              <div className="flex justify-end gap-3">
                <button
                  onClick={() => setShowLogoutModal(false)}
                  type="button"
                  className="
                    px-4 py-2 rounded-xl cursor-pointer
                    bg-slate-100 text-slate-700 hover:bg-slate-200 transition
                    dark:bg-white/10 dark:text-gray-200 dark:hover:bg-white/15
                  "
                >
                  {t("Topbar.No")}
                </button>

                <button
                  onClick={confirmLogout}
                  type="button"
                  className="
                    px-4 py-2 rounded-xl cursor-pointer
                    bg-red-600 text-white hover:bg-red-500 transition
                  "
                >
                  {t("Topbar.Yes")}
                </button>
              </div>
            </div>
          </div>
        </Portal>
      )}
    </header>
  );
}
