import { useEffect } from "react";
import { Users } from "lucide-react";
import UsersTable from "./UsersTable";
import { useUsersStore } from "../../../../store/users.store";
import ExportUsersButton from "../../../../components/users/ExportUsersButton";

const UsersPage = () => {
  const fetchUsers = useUsersStore((s) => s.fetchUsers);
  const total = useUsersStore((s) => s.total);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        {/* Left: title + total */}
        <div className="flex items-center gap-3">
          <Users className="h-6 w-6 text-blue-600 dark:text-blue-400" />

          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Users
          </h1>

          {/* Total badge */}
          <span
            className="
              inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-sm font-semibold
              bg-gradient-to-r from-blue-500 to-indigo-500 text-white
              shadow-sm shadow-blue-500/30
              dark:from-blue-600 dark:to-indigo-600
            "
            title="Total users"
          >
            {total.toLocaleString()}
          </span>
        </div>

        {/* Right: export + subtitle */}
        <div className="flex items-center gap-3">
          <p className="hidden sm:block text-sm text-slate-500 dark:text-slate-400">
            All registered users
          </p>

          {/* ✅ Export Button */}
          <ExportUsersButton />
        </div>
      </div>

      <UsersTable />
    </div>
  );
};

export default UsersPage;
