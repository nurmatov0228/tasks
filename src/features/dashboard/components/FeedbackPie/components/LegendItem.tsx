import { useTranslation } from "react-i18next";
import type { DataItem } from "../FeedbackPie.types";
import { COLORS } from "../FeedbackPie.constants";
import { calcPct } from "../FeedbackPie.utils";

type Props = {
  item: DataItem;
  total: number;
  active: boolean;
  onEnter: () => void;
  onLeave: () => void;
};

export default function LegendItem({
  item,
  total,
  active,
  onEnter,
  onLeave,
}: Props) {
  const { t } = useTranslation();
  const pct = calcPct(item.value, total);

  return (
    <div
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      className={`relative overflow-hidden p-4 rounded-2xl transition-all duration-300 cursor-pointer ${
        active
          ? "bg-gray-700/45 shadow-lg scale-[1.01] border"
          : "bg-gray-700/20 hover:bg-gray-700/30 border border-transparent"
      }`}
      style={{
        borderColor: active ? `${COLORS[item.type]}80` : "transparent",
        boxShadow: active ? `0 0 24px ${COLORS[item.type]}20` : "none",
      }}
    >
      {active && (
        <div
          className="absolute inset-0 opacity-10"
          style={{
            background: `radial-gradient(circle at 20% 30%, ${COLORS[item.type]}, transparent 60%)`,
          }}
        />
      )}

      <div className="relative z-10">
        <div className="flex items-center justify-between gap-4 mb-3">
          <div className="flex items-center gap-3 min-w-0">
            <span
              className="w-4 h-4 rounded-full shrink-0"
              style={{ backgroundColor: COLORS[item.type] }}
            />
            <span className="font-semibold text-white text-base truncate">
              {t(`feedbackTypes.${item.type}`)}
            </span>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="text-gray-300 text-sm">
              <span className="font-bold text-white">{item.value}</span>{" "}
              <span className="text-gray-400">
                {t("feedbacks.users")}
              </span>
            </div>

            <div
              className="px-3 py-1.5 rounded-lg font-bold text-sm min-w-[64px] text-center"
              style={{
                backgroundColor: `${COLORS[item.type]}25`,
                color: COLORS[item.type],
                border: `1px solid ${COLORS[item.type]}45`,
              }}
            >
              {pct}%
            </div>
          </div>
        </div>

        <div className="h-2.5 bg-gray-800/80 rounded-full overflow-hidden shadow-inner">
          <div
            className="h-full rounded-full transition-all duration-700 ease-out relative overflow-hidden"
            style={{
              width: `${pct}%`,
              background: `linear-gradient(90deg, ${COLORS[item.type]}, ${COLORS[item.type]}cc)`,
              boxShadow: `0 0 12px ${COLORS[item.type]}55`,
            }}
          >
            <div
              className="absolute inset-0 opacity-35"
              style={{
                background:
                  "linear-gradient(90deg, transparent, rgba(255,255,255,0.35), transparent)",
                animation: active ? "shimmer 1.8s infinite" : "none",
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
