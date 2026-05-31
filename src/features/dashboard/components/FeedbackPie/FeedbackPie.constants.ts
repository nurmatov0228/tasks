import { FeedbackType, type FeedbackType as FType } from "./FeedbackPie.types";

export const COLORS: Record<FType, string> = {
  [FeedbackType.LowQuality]: "#ff6b6b",
  [FeedbackType.StaffBehavior]: "#ffa726",
  [FeedbackType.Satisfied]: "#4ecdc4",
  [FeedbackType.HighPrices]: "#4d96ff",
  [FeedbackType.Other]: "#c77dff",
};

export const LABELS: Record<FType, string> = {
  [FeedbackType.LowQuality]: "Low Quality",
  [FeedbackType.StaffBehavior]: "Staff Behavior",
  [FeedbackType.Satisfied]: "Satisfied",
  [FeedbackType.HighPrices]: "High Prices",
  [FeedbackType.Other]: "Other",
};
