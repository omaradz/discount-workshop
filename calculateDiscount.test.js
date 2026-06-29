const { calculateDiscount } = require('./calculateDiscount');

test('gold member gets 20% off', () => {
  const result = calculateDiscount(100, 'gold');
  expect(result).toBe(80);
});

test('silver member gets 10% off', () => {
  const result = calculateDiscount(100, 'silver');
  expect(result).toBe(90);
});

test('regular member gets no discount', () => {
  const result = calculateDiscount(100, 'regular');
  expect(result).toBe(100);
});

test('throws error for zero price', () => {
  expect(() => calculateDiscount(0, 'gold')).toThrow();
});

test('throws error for negative price', () => {
  expect(() => calculateDiscount(-50, 'silver')).toThrow();
});

test('rounds to 2 decimal places', () => {
  const result = calculateDiscount(33.33, 'gold');
  expect(result).toBe(26.66);
});

test('unknown member type defaults to no discount', () => {
  const result = calculateDiscount(100, 'platinum');
  expect(result).toBe(100);
});

test('very small prices round correctly', () => {
  const result = calculateDiscount(0.01, 'gold');
  expect(result).toBe(0.01);
});

test('silver member rounding with edge decimal', () => {
  const result = calculateDiscount(33.33, 'silver');
  expect(result).toBe(30.00);
});