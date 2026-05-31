import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

export default function AdminLayout() {
  return (
    <div className="flex h-screen bg-gradient-to-br from-slate-50 via-gray-50 to-slate-100 dark:from-[#0b1220] dark:via-[#0b1220] dark:to-[#07101e]">
      <Sidebar />

      <div className="flex flex-1 flex-col">
        <Topbar />

        {/* CONTENT WRAPPER */}
        <main className="flex-1 overflow-y-auto p-6">
          <div className="mx-auto w-full max-w-6xl">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
