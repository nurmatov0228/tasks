import { useTranslation } from "react-i18next";

export default function RecentFeedbacks() {
  const { t } = useTranslation();

  const feedbacks = [
  {
    id: t("feedbacks.feedback1.id"),
    user: t("feedbacks.feedback1.user"),
    message: t("feedbacks.feedback1.message"),
    status: t("feedbacks.feedback1.status"),
  },
  {
    id: t("feedbacks.feedback2.id"),
    user: t("feedbacks.feedback2.user"),
    message: t("feedbacks.feedback2.message"),
    status: t("feedbacks.feedback2.status"),
  },
  {
    id: t("feedbacks.feedback3.id"),
    user: t("feedbacks.feedback3.user"),
    message: t("feedbacks.feedback3.message"),
    status: t("feedbacks.feedback3.status"),
  },
  ];

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm">
      <div className="p-4 border-b dark:border-gray-700">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
          Recent Feedbacks
        </h2>
      </div>

      <div className="divide-y dark:divide-gray-700">
        {feedbacks.map((fb) => (
          <div key={fb.id} className="p-4 flex justify-between items-center">
            <div>
              <p className="font-medium text-gray-900 dark:text-white">
                {fb.user}
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {fb.message}
              </p>
            </div>

            <span
              className={`text-sm px-3 py-1 rounded-full ${
                fb.status === "New"
                  ? "bg-yellow-100 text-yellow-700"
                  : fb.status === "Resolved"
                  ? "bg-green-100 text-green-700"
                  : "bg-blue-100 text-blue-700"
              }`}
            >
              {fb.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
