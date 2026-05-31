import type { DataItem } from "../FeedbackPie.types";
import LegendItem from "./LegendItem";

type Props = {
  data: DataItem[];
  total: number;
  activeIndex: number | null;
  setActiveIndex: (i: number | null) => void;
};

export default function LegendList({ data, total, activeIndex, setActiveIndex }: Props) {
  return (
    <div className="space-y-4">
      {data.map((item, index) => (
        <LegendItem
          key={item.type}
          item={item}
          total={total}
          active={activeIndex === index}
          onEnter={() => setActiveIndex(index)}
          onLeave={() => setActiveIndex(null)}
        />
      ))}

      <style>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
      `}</style>
    </div>
  );
}
