export function formatINR(value: number): string {
  if (!Number.isFinite(value)) throw new Error("Amount must be a finite number.");
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2
  }).format(value);
}
