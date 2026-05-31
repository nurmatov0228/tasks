import { FeedbackType, type Feedback } from "./feedback";

function normalizeType(type: any): FeedbackType {
  const v = String(type || "").trim();

  if (v === FeedbackType.LowQuality) return FeedbackType.LowQuality;
  if (v === FeedbackType.StaffBehavior) return FeedbackType.StaffBehavior;
  if (v === FeedbackType.Satisfied) return FeedbackType.Satisfied;
  if (v === FeedbackType.HighPrices) return FeedbackType.HighPrices;

  return FeedbackType.Other;
}

export function buildPieData(feedbacks: Feedback[]) {
  const map: Record<FeedbackType, number> = {
    [FeedbackType.LowQuality]: 0,
    [FeedbackType.StaffBehavior]: 0,
    [FeedbackType.Satisfied]: 0,
    [FeedbackType.HighPrices]: 0,
    [FeedbackType.Other]: 0,
  };

  (feedbacks ?? []).forEach((f) => {
    const t = normalizeType(f.type);
    map[t] += 1;
  });

  return Object.entries(map)
    .filter(([, value]) => value > 0)
    .map(([type, value]) => ({
      type: type as FeedbackType,
      value,
    }));
}
