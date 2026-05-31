import { Period } from "./feedback";

export function isInPeriod(date: string, period: Period): boolean {
  if (period === Period.All) return true;

  const created = new Date(date);
  const now = new Date();

  if (Number.isNaN(created.getTime())) return false;

  const diffDays = (now.getTime() - created.getTime()) / (1000 * 60 * 60 * 24);

  switch (period) {
    case Period.Last_week:
      return diffDays <= 7;
    case Period.Last_month:
      return diffDays <= 30;
    case Period.Last_3_months:
      return diffDays <= 90;
    default:
      return true;
  }
}
