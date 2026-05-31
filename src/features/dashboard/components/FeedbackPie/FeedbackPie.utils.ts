import type { DataItem } from "./FeedbackPie.types";

export function calcTotal(data: DataItem[]) {
  return data.reduce((sum, item) => sum + item.value, 0);
}

export function calcPct(value: number, total: number) {
  return total ? Math.round((value / total) * 100) : 0;
}
