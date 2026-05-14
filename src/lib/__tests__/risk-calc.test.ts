
import { calculateStake, calculateNextMartingaleStake, shouldStopTrading } from '../../utils/risk-calc';

describe('risk-calc', () => {
  test('calculateStake should return correct stake', () => {
    expect(calculateStake(100, 1)).toBe(1);
    expect(calculateStake(500, 2)).toBe(10);
  });

  test('calculateNextMartingaleStake should return multiplied stake', () => {
    expect(calculateNextMartingaleStake(1, 2.1)).toBe(2.1);
    expect(calculateNextMartingaleStake(2, 2)).toBe(4);
  });

  test('shouldStopTrading should return true when limits reached', () => {
    expect(shouldStopTrading(-10, 10, 50)).toBe(true);
    expect(shouldStopTrading(50, 10, 50)).toBe(true);
    expect(shouldStopTrading(5, 10, 50)).toBe(false);
  });
});
