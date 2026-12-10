/** Formats a cost amount by magnitude: 4 decimals under a cent, 3 under a dollar, 2 above. */
export function formatCost(amount: number, currency = "$"): string {
  if (amount === 0) return `${currency}0.0000`
  if (amount < 0.01) return `${currency}${amount.toFixed(4)}`
  if (amount < 1) return `${currency}${amount.toFixed(3)}`
  return `${currency}${amount.toFixed(2)}`
}
