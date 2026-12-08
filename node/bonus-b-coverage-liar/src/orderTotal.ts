export function orderTotal(quantity: number, unitPrice: number, tier: string): number {
  let total = quantity * unitPrice;
  if (quantity >= 100) {
    total = total * 0.9;
  }
  if (tier === "gold") {
    total = total * 0.95;
  }
  const shipping = total > 50 ? 0 : 5;
  return total + shipping;
}
