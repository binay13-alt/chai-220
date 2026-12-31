export type ApiHealth = {
  status: "ok" | "error";
  application: string;
  phase: number;
  timestamp: string;
};

export type CurrencyAmount = {
  amount: string;
  currency: "INR";
};
