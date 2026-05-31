import { NavLink } from "react-router-dom";
import { Home, MessageSquare, User, ChevronDown, Users } from "lucide-react";
import { useUIStore } from "../../store/ui.store";
import { useTranslation } from "react-i18next";
import { useState } from "react";

export default function Sidebar() {
  const { t } = useTranslation();
  const { sidebarOpen } = useUIStore();
  const [profileOpen, setProfileOpen] = useState(false);

  const baseLink =
    "group flex items-center gap-2 px-3 py-2.5 rounded-xl transition-colors duration-200";

  const inactive =
    "text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10";

  const active =
    "bg-blue-600 text-white shadow-sm hover:bg-blue-600 dark:hover:bg-blue-600";

  const subBase =
    "block px-3 py-2 rounded-xl text-sm transition-colors duration-200";
  const subInactive =
    "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/10";
  const subActive =
    "bg-blue-600 text-white hover:bg-blue-600 dark:hover:bg-blue-600";

  return (
    <aside
      className={[
        "w-64 p-4 border-r",
        "bg-white dark:bg-gray-800",
        "border-slate-200 dark:border-gray-700",
        "shadow-[0_10px_30px_rgba(15,23,42,0.06)] dark:shadow-none",
        sidebarOpen ? "block" : "hidden",
        "md:block",
      ].join(" ")}
    >
      {/* Header */}
      <div className="mb-6 relative pr-12">
        {/* ✅ Logo (top-right, round) */}
        <div className="absolute right-0 top-0">
          <div
            className="
              h-10 w-10 rounded-full overflow-hidden
              border border-slate-200 dark:border-gray-700
              bg-white dark:bg-gray-900
              shadow-sm
            "
            title="Logo"
          >
            <img
              src="/icon.jpeg" // <-- shu yerga o'zingizni logongiz pathini qo'ying
              alt="Logo"
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        <h2 className="text-xl font-semibold tracking-tight text-slate-900 dark:text-white">
          {t("Sidebar.Admin")}
        </h2>

        <p
          className="
            mt-1 text-xs font-medium
            bg-gradient-to-r from-blue-600 to-indigo-600
            bg-clip-text text-transparent
            dark:from-blue-400 dark:to-indigo-400
          "
        >
          {t("Sidebar.Manage") || "Manage your dashboard"}
        </p>
      </div>

      <nav className="space-y-2">
        <NavLink
          to="/admin/dashboard"
          className={({ isActive }) =>
            `${baseLink} ${isActive ? active : inactive}`
          }
        >
          <Home size={18} className="opacity-90" />
          <span className="text-sm font-medium">{t("Sidebar.Dashboard")}</span>
        </NavLink>

        <NavLink
          to="/admin/feedbacks"
          className={({ isActive }) => `${baseLink} ${isActive ? active : inactive}`}
        >
          <MessageSquare size={18} className="opacity-90" />
          <span className="text-sm font-medium">{t("Sidebar.Feedbacks")}</span>
        </NavLink>

        <NavLink
          to="/admin/users"
          className={({ isActive }) =>
            `${baseLink} ${isActive ? active : inactive}`
          }
        >
          <Users size={18} className="opacity-90" />
          <span className="text-sm font-medium">{t("Sidebar.Users")}</span>
        </NavLink>

        {/* PROFILE BUTTON */}
        <button
          type="button"
          onClick={() => setProfileOpen((prev) => !prev)}
          className={`${baseLink} ${inactive} w-full justify-between`}
        >
          <div className="flex items-center gap-2">
            <User size={18} className="opacity-90" />
            <span className="text-sm font-medium">{t("Sidebar.Profile")}</span>
          </div>

          <ChevronDown
            size={16}
            className={`transition-transform duration-200 ${
              profileOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        {profileOpen && (
          <div className="ml-3 mt-1 space-y-1 border-l border-slate-200 dark:border-gray-700/60 pl-3">
            <NavLink
              to="/admin/profile"
              className={({ isActive }) =>
                `${subBase} ${isActive ? subActive : subInactive}`
              }
            >
              {t("Sidebar.EditProfile") || "Edit Profile"}
            </NavLink>

            <NavLink
              to="/admin/change-password"
              className={({ isActive }) =>
                `${subBase} ${isActive ? subActive : subInactive}`
              }
            >
              {t("Sidebar.ChangePassword") || "Change Password"}
            </NavLink>
          </div>
        )}
      </nav>
    </aside>
  );
}
