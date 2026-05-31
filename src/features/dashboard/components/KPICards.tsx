import { MessageSquare, Users, CheckCircle, Clock } from "lucide-react";
import { useTranslation } from "react-i18next";

type KPICardsProps = {
  totalFeedbacks: number;
  pending: number;
  resolved: number;
  totalUsers: number;
  loading?: boolean;
};

export default function KPICards({
  totalFeedbacks,
  pending,
  resolved,
  totalUsers,
  loading = false,
}: KPICardsProps) {
  const { t } = useTranslation();

  const stats = [
    {
      title: t("stats.stats1.title", { defaultValue: "Total feedbacks" }),
      value: totalFeedbacks,
      icon: MessageSquare,
      color: "bg-indigo-500",
    },
    {
      title: t("stats.stats2.title", { defaultValue: "Pending" }),
      value: pending,
      icon: Clock,
      color: "bg-yellow-500",
    },
    {
      title: t("stats.stats3.title", { defaultValue: "Resolved" }),
      value: resolved,
      icon: CheckCircle,
      color: "bg-emerald-500",
    },
    {
      title: t("stats.stats4.title", { defaultValue: "Users" }),
      value: totalUsers,
      icon: Users,
      color: "bg-blue-500",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <div
            key={stat.title}
            className="
              bg-white dark:bg-gray-800
              rounded-xl p-4 shadow-sm
              flex items-center justify-between
            "
          >
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {stat.title}
              </p>

              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {loading ? "..." : stat.value}
              </p>
            </div>

            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center text-white ${stat.color}`}
            >
              <Icon size={20} />
            </div>
          </div>
        );
      })}
    </div>
  );
}
