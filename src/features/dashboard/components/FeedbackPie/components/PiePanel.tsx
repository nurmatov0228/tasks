// PiePanel.tsx
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import { useTranslation } from "react-i18next";
import type { DataItem } from "../FeedbackPie.types";
import { COLORS } from "../FeedbackPie.constants";
import CenterTotalBadge from "./CenterTotalBadge";
import PieGradients from "./PieGradients";
import { calcPct } from "../FeedbackPie.utils";

type Props = {
  data: DataItem[];
  total: number;
  activeIndex: number | null;
  setActiveIndex: (i: number | null) => void;
};

function ChartTooltip({ active, payload, total }: any) {
  const { t } = useTranslation();

  if (!active || !payload?.length) return null;

  const raw = payload[0].payload as DataItem;
  const pct = calcPct(raw.value, total);

  return (
    <div className="bg-gray-800/95 backdrop-blur-sm p-4 rounded-2xl shadow-2xl border border-gray-700 min-w-[260px]">
      {/* Category title */}
      <p className="font-bold text-white mb-2 text-base">
        {t(`feedback.types.${raw.type}`)}
      </p>

      <div className="flex items-baseline gap-2 mb-2">
        <span
          className="font-black text-3xl"
          style={{ color: COLORS[raw.type] }}
        >
          {raw.value}
        </span>
        <span className="text-gray-400 text-sm">
          {t("feedback.users")}
        </span>
      </div>

      <div className="pt-2 border-t border-gray-700">
        <span className="text-gray-300 text-sm font-semibold">
          {pct}%
        </span>
        <span className="text-gray-500 text-xs ml-1">
          {t("feedback.ofTotal")}
        </span>
      </div>
    </div>
  );
}

export default function PiePanel({
  data,
  total,
  activeIndex,
  setActiveIndex,
}: Props) {
  return (
    <div className="relative">
      <div className="relative isolate h-[340px] w-full">
        <ResponsiveContainer>
          <PieChart>
            <PieGradients data={data} />

            <Pie
              data={data}
              dataKey="value"
              nameKey="type"
              cx="50%"
              cy="50%"
              outerRadius={130}
              innerRadius={72}
              paddingAngle={3}
              startAngle={90}
              endAngle={-270}
              onMouseEnter={(_, i) => setActiveIndex(i)}
              onMouseLeave={() => setActiveIndex(null)}
              strokeWidth={7}
              stroke="#111827"
              strokeLinecap="round"
            >
              {data.map((item, i) => (
                <Cell
                  key={item.type}
                  fill={`url(#grad-${item.type})`}
                  style={{
                    cursor: "pointer",
                    transition: "all 220ms ease",
                    filter:
                      activeIndex === i
                        ? `drop-shadow(0 10px 20px ${COLORS[item.type]}45)`
                        : "drop-shadow(0 4px 10px rgba(0,0,0,0.35))",
                    transform:
                      activeIndex === i ? "scale(1.03)" : "scale(1)",
                    transformOrigin: "center",
                  }}
                />
              ))}
            </Pie>

            <Tooltip
              cursor={false}
              wrapperStyle={{
                zIndex: 9999,
                pointerEvents: "none",
                outline: "none",
              }}
              content={(props) => (
                <ChartTooltip {...props} total={total} />
              )}
            />
          </PieChart>
        </ResponsiveContainer>

        <CenterTotalBadge total={total} />
      </div>
    </div>
  );
}
