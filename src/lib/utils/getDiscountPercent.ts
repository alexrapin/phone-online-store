export const getDiscountPercent = (fullPrice: number, price: number) =>
  fullPrice > price ? Math.round(((fullPrice - price) / fullPrice) * 100) : 0;
