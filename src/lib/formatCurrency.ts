/**
 * Format INR for display (e.g. ₹20k, ₹1.5L).
 */
export function formatCurrencyINR(amount: number): string {
  if (amount >= 100_000) {
    const lacs = amount / 100_000
    return lacs % 1 === 0
      ? `₹${lacs}L`
      : `₹${lacs.toFixed(1)}L`
  }
  if (amount >= 1_000) {
    const k = amount / 1_000
    return k % 1 === 0 ? `₹${k}k` : `₹${k.toFixed(1)}k`
  }
  return `₹${amount}`
}

/**
 * Format a budget range for display.
 */
export function formatBudgetRange(min: number, max: number): string {
  return `${formatCurrencyINR(min)} – ${formatCurrencyINR(max)}`
}
