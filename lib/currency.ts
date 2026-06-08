type MoneyRow = { amount: number; currency?: string };

/** Sum rows by currency and format — never adds mixed currencies as one number. */
export function formatTotalsByCurrency(rows: MoneyRow[]): string {
  const totals = new Map<string, number>();
  for (const row of rows) {
    const code = (row.currency || "INR").toUpperCase();
    totals.set(code, (totals.get(code) ?? 0) + Number(row.amount || 0));
  }
  if (totals.size === 0) return formatMoney(0, "INR");
  if (totals.size === 1) {
    const [code, amount] = [...totals.entries()][0];
    return formatMoney(amount, code);
  }
  return [...totals.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([code, amount]) => `${formatMoney(amount, code)} pending`)
    .join(" · ");
}

/** Format collected totals (same grouping, without "pending" suffix). */
export function formatCollectedByCurrency(rows: MoneyRow[]): string {
  const totals = new Map<string, number>();
  for (const row of rows) {
    const code = (row.currency || "INR").toUpperCase();
    totals.set(code, (totals.get(code) ?? 0) + Number(row.amount || 0));
  }
  if (totals.size === 0) return formatMoney(0, "INR");
  if (totals.size === 1) {
    const [code, amount] = [...totals.entries()][0];
    return formatMoney(amount, code);
  }
  return [...totals.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([code, amount]) => formatMoney(amount, code))
    .join(" · ");
}

/** Format amount with correct symbol and locale for common freelancer currencies. */
export function formatMoney(amount: number, currency = "INR"): string {
  const code = (currency || "INR").toUpperCase();
  const n = Number(amount) || 0;
  const localeMap: Record<string, string> = {
    INR: "en-IN",
    EUR: "de-DE",
    GBP: "en-GB",
    USD: "en-US",
    CAD: "en-CA",
    AUD: "en-AU",
    SGD: "en-SG",
  };
  const locale = localeMap[code] || "en-US";
  try {
    return new Intl.NumberFormat(locale, { style: "currency", currency: code }).format(n);
  } catch {
    const sym: Record<string, string> = { 
      INR: "₹", 
      USD: "$", 
      EUR: "€", 
      GBP: "£", 
      CAD: "$", 
      AUD: "$", 
      SGD: "$" 
    };
    return `${sym[code] ?? code + " "}${n.toLocaleString(locale)}`;
  }
}
