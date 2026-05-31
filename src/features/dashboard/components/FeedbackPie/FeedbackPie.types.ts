export const FeedbackType = {
  LowQuality: "LowQuality",
  StaffBehavior: "StaffBehavior",
  Satisfied: "Satisfied",
  HighPrices: "HighPrices",
  Other: "Other",
} as const;

export type FeedbackType = (typeof FeedbackType)[keyof typeof FeedbackType];

export type DataItem = {
  type: FeedbackType;
  value: number;
};

export type FeedbackPieProps = {
  title: string;
  data: DataItem[];
};
