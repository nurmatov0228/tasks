import type { DataItem } from "../FeedbackPie.types";
import { COLORS, LABELS } from "../FeedbackPie.constants";
import { calcPct } from "../FeedbackPie.utils";

export default function HoverCard({
  item,
  total,
}: {
  item: DataItem;
  total: number;
}) {
  const pct = calcPct(item.value, total);

  return (
    <div className="bg-gray-800/95 backdrop-blur-sm p-4 rounded-2xl shadow-2xl border border-gray-700">
      <p className="font-bold text-white mb-2 text-base">{LABELS[item.type]}</p>

      <div className="flex items-baseline gap-2 mb-2">
        <span className="font-black text-3xl" style={{ color: COLORS[item.type] }}>
          {item.value}
        </span>
        <span className="text-gray-400 text-sm">users</span>
      </div>

      <div className="pt-2 border-t border-gray-700">
        <span className="text-gray-300 text-sm font-semibold">{pct}%</span>
        <span className="text-gray-500 text-xs ml-1">of total</span>
      </div>
    </div>
  );
}
