function calculateDiscount(price, memberType) {
  if (price <= 0) {
    throw new Error('Price must be positive');
  }
  const multiplier = memberType === 'gold' ? 0.8 : memberType === 'silver' ? 0.9 : 1;
  const finalPrice = price * multiplier;
  return Math.round(finalPrice * 100) / 100;
}

module.exports = { calculateDiscount };
