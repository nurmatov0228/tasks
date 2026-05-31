import { useMemo, useState } from "react";
import type { FeedbackPieProps } from "../FeedbackPie/FeedbackPie.types";
import { calcTotal } from "../FeedbackPie/FeedbackPie.utils";
import GlowBackground from "../FeedbackPie/components/GlowBackground";
import Header from "../FeedbackPie/components/Header";
import EmptyState from "../FeedbackPie/components/EmptyState";
import PiePanel from "../FeedbackPie/components/PiePanel";
import LegendList from "../FeedbackPie/components/LegendList";

export default function FeedbackPie({ title, data }: FeedbackPieProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const total = useMemo(() => calcTotal(data), [data]);

  return (
    <div
      className="
        relative overflow-hidden rounded-3xl p-8 border

        /* ✅ LIGHT (default) */
        bg-white
        border-slate-200
        shadow-[0_16px_40px_rgba(15,23,42,0.08)]

        /* ✅ DARK (EXACT OLD LOOK) */
        dark:bg-gradient-to-br dark:from-gray-800 dark:via-gray-850 dark:to-gray-900
        dark:border-gray-700/50
        dark:shadow-2xl
      "
    >
      {/* ✅ LIGHT subtle background (ONLY light, never affects dark) */}
      <div className="absolute inset-0 pointer-events-none dark:hidden">
        <div className="absolute -top-28 -right-28 h-96 w-96 rounded-full bg-blue-100 blur-3xl opacity-60" />
        <div className="absolute -bottom-28 -left-28 h-96 w-96 rounded-full bg-indigo-100 blur-3xl opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-br from-white via-slate-50 to-slate-100 opacity-90" />
      </div>

      {/* ✅ DARK glow (same as before) */}
      <div className="hidden dark:block">
        <GlowBackground />
      </div>

      <div className="relative z-10">
        <Header title={title} total={total} />

        {data.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-[420px_1fr] gap-8 items-start">
            <PiePanel
              data={data}
              total={total}
              activeIndex={activeIndex}
              setActiveIndex={setActiveIndex}
            />
            <LegendList
              data={data}
              total={total}
              activeIndex={activeIndex}
              setActiveIndex={setActiveIndex}
            />
          </div>
        )}
      </div>
    </div>
  );
}
