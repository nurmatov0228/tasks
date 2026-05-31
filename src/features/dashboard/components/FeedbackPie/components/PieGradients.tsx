import type { DataItem } from "../FeedbackPie.types";
import { COLORS } from "../FeedbackPie.constants";

export default function PieGradients({ data }: { data: DataItem[] }) {
  return (
    <defs>
      {data.map((item) => (
        <linearGradient
          key={item.type}
          id={`grad-${item.type}`}
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor={COLORS[item.type]} stopOpacity={1} />
          <stop offset="100%" stopColor={COLORS[item.type]} stopOpacity={0.75} />
        </linearGradient>
      ))}
    </defs>
  );
}
