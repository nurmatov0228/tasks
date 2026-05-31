import { useMemo, useState } from "react";
import { Period, type Feedback } from "../../../store/feedback";
import { isInPeriod } from "../../../store/feedbackPeriod";
import FeedbackPie from "./FeedbackPie";
import { useTranslation } from "react-i18next";
import { buildPieData } from "../../../store/feedbackPie";

type Props = {
  feedbacks: Feedback[]; // ✅ endi rawData emas
};

type FilterKey = "Last_week" | "Last_month" | "Last_3_months";

const FILTERS: { key: FilterKey; period: Period; i18nKey: string; color: string }[] =
  [
    {
      key: "Last_week",
      period: Period.Last_week,
      i18nKey: "feedbacks.Last week",
      color: "#4d96ff",
    },
    {
      key: "Last_month",
      period: Period.Last_month,
      i18nKey: "feedbacks.Last month",
      color: "#4ecdc4",
    },
    {
      key: "Last_3_months",
      period: Period.Last_3_months,
      i18nKey: "feedbacks.Last 3 months",
      color: "#c77dff",
    },
  ];

export default function FeedbackPieSection({ feedbacks }: Props) {
  const { t } = useTranslation();
  const [filter, setFilter] = useState<FilterKey>("Last_week");

  const activeFilter = FILTERS.find((f) => f.key === filter)!;

  const filteredFeedbacks = useMemo(() => {
    return (feedbacks ?? []).filter((fb) =>
      isInPeriod(fb.createdAt, activeFilter.period)
    );
  }, [feedbacks, activeFilter.period]);

  const pieData = useMemo(
    () => buildPieData(filteredFeedbacks),
    [filteredFeedbacks]
  );

  return (
    <div className="space-y-5">
      {/* header row: title left, filters right */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="font-bold text-xl text-slate-900 dark:text-white">
            {t("feedbacks.sectionTitle", { defaultValue: "Feedback" })}
          </h2>
          <p className="text-sm text-slate-500 dark:text-gray-400">
            {t("feedbacks.sectionSubtitle", {
              defaultValue: "Choose period to filter chart",
            })}
          </p>
        </div>

        {/* FILTER RIGHT */}
        <div className="flex flex-wrap justify-start sm:justify-end gap-2">
          {FILTERS.map((f) => (
            <FilterChip
              key={f.key}
              active={f.key === filter}
              label={t(f.i18nKey)}
              color={f.color}
              onClick={() => setFilter(f.key)}
            />
          ))}
        </div>
      </div>

      {/* ONE PIE */}
      <FeedbackPie title={t(activeFilter.i18nKey)} data={pieData} />
    </div>
  );
}

function FilterChip({
  active,
  label,
  color,
  onClick,
}: {
  active: boolean;
  label: string;
  color: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`
        relative px-4 py-2 rounded-xl text-sm font-semibold transition-all
        border backdrop-blur-md
        ${
          active
            ? "text-slate-900 dark:text-white"
            : "text-slate-600 dark:text-gray-300 hover:text-slate-900 dark:hover:text-white"
        }
      `}
      style={{
        background: active ? `${color}14` : "rgba(148, 163, 184, 0.18)",
        borderColor: active ? `${color}70` : "rgba(148,163,184,0.25)",
        boxShadow: active ? `0 0 24px ${color}25` : "none",
      }}
    >
      {/* glow dot */}
      <span
        className="inline-block w-2.5 h-2.5 rounded-full mr-2 align-middle"
        style={{
          backgroundColor: color,
          boxShadow: active ? `0 0 10px ${color}` : "none",
          opacity: active ? 1 : 0.65,
        }}
      />
      {label}

      {/* active shine */}
      {active && (
        <span
          className="pointer-events-none absolute inset-0 rounded-xl"
          style={{
            background:
              "linear-gradient(135deg, rgba(255,255,255,0.18) 0%, transparent 60%)",
          }}
        />
      )}
    </button>
  );
}
