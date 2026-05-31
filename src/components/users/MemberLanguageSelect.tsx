import toast from "react-hot-toast";
import { useUsersStore } from "../../store/users.store";
import { ChevronDown } from "lucide-react";

const LANG_UI: Record<"uz" | "ru" | "en", string> = {
  uz: "text-blue-600 dark:text-blue-300",
  ru: "text-red-600 dark:text-red-300",
  en: "text-green-600 dark:text-green-300",
};

type Props = {
  userId: string;
  value: "uz" | "ru" | "en";
};

const MemberLanguageSelect = ({ userId, value }: Props) => {
  const changeUserLanguage = useUsersStore((s) => s.changeUserLanguage);

  const onChange = async (lang: "uz" | "ru" | "en") => {
    try {
      await changeUserLanguage(userId, lang);
      toast.success("Language updated successfully");
    } catch {
      toast.error("Failed to update language");
    }
  };

  return (
    <div className="relative inline-flex items-center">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as "uz" | "ru" | "en")}
        className={[
          "appearance-none",
          // size
          "h-9 min-w-[72px] pl-3 pr-10 text-sm font-semibold uppercase",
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
          // language color
          LANG_UI[value],
          // cursor
          "cursor-pointer",
        ].join(" ")}
      >
        <option value="uz">UZ</option>
        <option value="ru">RU</option>
        <option value="en">EN</option>
      </select>

      <ChevronDown
        size={16}
        className={[
          "pointer-events-none absolute right-3 top-1/2 -translate-y-1/2",
          "opacity-80",
          LANG_UI[value],
        ].join(" ")}
      />
    </div>
  );
};

export default MemberLanguageSelect;