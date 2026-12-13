export function calculateTax(price: number, category: string): number {
  const taxRate = category === "grocery" ? 3 : 4.75;

  return price * (taxRate / 100);
}
