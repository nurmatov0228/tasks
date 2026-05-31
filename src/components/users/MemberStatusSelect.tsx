import toast from "react-hot-toast";
import { useUsersStore } from "../../store/users.store";
import { ChevronDown } from "lucide-react";

const STATUS_UI: Record<"Active" | "Block", { color: string; dot: string }> = {
  Active: {
    color: "text-green-700 dark:text-green-300",
    dot: "bg-green-500",
  },
  Block: {
    color: "text-red-700 dark:text-red-300",
    dot: "bg-red-500",
  },
};

type Props = {
  userId: string;
  value: "Active" | "Block";
};

const MemberStatusSelect = ({ userId, value }: Props) => {
  const changeUserStatus = useUsersStore((s) => s.changeUserStatus);

  const onChange = async (status: "Active" | "Block") => {
    try {
      await changeUserStatus(userId, status);
      toast.success("User status updated successfully");
    } catch {
      toast.error("Failed to update user status");
    }
  };

  return (
    <div className="relative inline-flex items-center">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as "Active" | "Block")}
        className={[
          "appearance-none",
          // size
          "h-9 min-w-[140px] pl-9 pr-12 text-sm font-semibold",
          // shape
          "rounded-xl",
          // bg + border
          "bg-white border border-slate-200 shadow-sm",
          "dark:bg-slate-900 dark:border-slate-700 dark:shadow-none",
          // hover
          "hover:bg-slate-50 dark:hover:bg-slate-800",
          // focus
          "focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500",
          "dark:focus:ring-blue-400/30 dark:focus:border-blue-400",
          // smooth
          "transition-colors",
          // state color
          STATUS_UI[value].color,
          // cursor
          "cursor-pointer",
        ].join(" ")}
      >
        <option value="Active">Active</option>
        <option value="Block">Block</option>
      </select>

      {/* status dot */}
      <span
        className={[
          "absolute left-3 top-1/2 -translate-y-1/2",
          "w-2.5 h-2.5 rounded-full",
          STATUS_UI[value].dot,
        ].join(" ")}
      />

      {/* chevron */}
      <ChevronDown
        size={16}
        className={[
          "pointer-events-none absolute right-3 top-1/2 -translate-y-1/2",
          "opacity-80",
          STATUS_UI[value].color,
        ].join(" ")}
      />
    </div>
  );
};

export default MemberStatusSelect;
