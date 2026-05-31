/**
 * Feedback turlari
 */
export enum FeedbackType {
  LowQuality = "LowQuality",
  StaffBehavior = "StaffBehavior",
  Satisfied = "Satisfied",
  HighPrices = "HighPrices",
  Other = "Other",
}

/**
 * Feedback statuslari
 */
export enum FeedbackStatus {
  Pending = "Pending",
  Resolved = "Resolved",
  Rejected = "Rejected",
}

/**
 * Dashboard / filter uchun periodlar
 */
export enum Period {
  Last_week = "Last_week",
  Last_month = "Last_month",
  Last_3_months = "Last_3_months",
  All = "All",
}

/**
 * Bitta feedback modeli (backendga mos)
 * ✅ telegramId, imageUrls qo‘shildi
 */
export interface Feedback {
  _id: string;
  telegramId: number;     // ✅ kerak
  branch: string;
  message: string;
  type: FeedbackType | string; // ✅ backend ba’zan string qaytarishi mumkin
  status: FeedbackStatus | string;
  imageUrls: string[];    // ✅ kerak
  createdAt: string;
}
