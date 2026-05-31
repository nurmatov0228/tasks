import MemberStatusSelect from "../../../../components/users/MemberStatusSelect";
import MemberLanguageSelect from "../../../../components/users/MemberLanguageSelect";
import { useUsersStore } from "../../../../store/users.store";
import Loader from "../../../../components/common/Loader";

const MEMBER_TYPE_UI: Record<
  "Worker" | "Client",
  { bg: string; text: string; border: string }
> = {
  Worker: {
    bg: "bg-purple-50 dark:bg-purple-900/30",
    text: "text-purple-700 dark:text-purple-300",
    border: "border-purple-200 dark:border-purple-700",
  },
  Client: {
    bg: "bg-blue-50 dark:bg-blue-900/30",
    text: "text-blue-700 dark:text-blue-300",
    border: "border-blue-200 dark:border-blue-700",
  },
};

const UsersTable = () => {
  const { users, loading, page, total, fetchUsers, limit } = useUsersStore();
  const totalPages = Math.ceil(total / limit);

  if (loading) {
    return (
      <div className="h-[600px]">
        <Loader label="Loading users..." />
      </div>
    );
  }

  return (
    <div className="w-full">
      <div
        className="
          overflow-x-auto rounded-2xl border
          bg-white border-slate-200 shadow-sm
          dark:bg-slate-900 dark:border-slate-800 dark:shadow-none
        "
      >
        <table className="w-full min-w-[920px]">
          <thead className="bg-slate-50 text-slate-600 dark:bg-slate-800 dark:text-slate-300 text-sm">
            <tr className="border-b border-slate-200 dark:border-slate-700">
              <th className="px-4 py-3 text-left font-semibold">Name</th>
              <th className="px-3 py-3 text-left font-semibold">Type</th>
              <th className="px-3 py-3 text-left font-semibold">Phone</th>
              <th className="px-3 py-3 text-left font-semibold">Telegram</th>
              <th className="px-3 py-3 text-left font-semibold">Lang</th>
              <th className="px-3 py-3 text-left font-semibold">Status</th>
            </tr>
          </thead>

          <tbody className="text-sm text-slate-700 dark:text-slate-200">
            {users.map((u) => {
              const typeUi = MEMBER_TYPE_UI[u.memberType as "Worker" | "Client"];

              return (
                <tr
                  key={u._id}
                  className="
                    border-t border-slate-100 hover:bg-slate-50
                    dark:border-slate-800 dark:hover:bg-slate-800/60
                    transition-colors
                  "
                >
                  <td className="px-4 py-3 font-semibold text-slate-900 dark:text-white">
                    {u.fullName}
                  </td>

                  <td className="px-3 py-3">
                    <span
                      className={[
                        "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold border capitalize",
                        typeUi?.bg,
                        typeUi?.text,
                        typeUi?.border,
                      ].join(" ")}
                    >
                      {u.memberType}
                    </span>
                  </td>

                  <td className="px-3 py-3">{u.phone}</td>

                  {/* ✅ TELEGRAM LINK */}
                  <td className="px-3 py-3">
                    {u.telegramUsername ? (
                      <a
                        href={`https://t.me/${u.telegramUsername}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="
                          text-blue-600 dark:text-blue-300 font-semibold
                          hover:underline cursor-pointer
                        "
                        title="Open Telegram profile"
                      >
                        @{u.telegramUsername}
                      </a>
                    ) : (
                      <span className="text-slate-400 dark:text-slate-500">
                        username yo‘q
                      </span>
                    )}
                  </td>

                  <td className="px-3 py-3">
                    <MemberLanguageSelect userId={u._id} value={u.language} />
                  </td>

                  <td className="px-3 py-3">
                    <MemberStatusSelect
                      userId={u._id}
                      value={u.memberStatus}
                    />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
        {Array.from({ length: totalPages }).map((_, i) => {
          const p = i + 1;
          const active = page === p;

          return (
            <button
              key={p}
              onClick={() => fetchUsers(p)}
              aria-current={active ? "page" : undefined}
              className={[
                "h-10 min-w-10 px-4 rounded-xl text-sm font-semibold transition-all cursor-pointer",
                "border focus:outline-none focus:ring-2 focus:ring-blue-500/30",
                active
                  ? "bg-blue-600 border-blue-600 text-white shadow-sm scale-[1.02]"
                  : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50 dark:bg-slate-900 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800",
              ].join(" ")}
            >
              {p}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default UsersTable;
