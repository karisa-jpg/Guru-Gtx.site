
import { getLastDigit, calculateDigitFrequency, calculateDigitPercentages } from '../digit-logic';

describe('digit-logic', () => {
  test('getLastDigit should return the last digit of a number', () => {
    expect(getLastDigit(123.45)).toBe(5);
    expect(getLastDigit(1000)).toBe(0);
    expect(getLastDigit(9.876)).toBe(6);
  });

  test('calculateDigitFrequency should count digits correctly', () => {
    const ticks = [1.1, 2.2, 3.3, 4.2, 5.1];
    const frequency = calculateDigitFrequency(ticks);
    expect(frequency[1]).toBe(2);
    expect(frequency[2]).toBe(2);
    expect(frequency[3]).toBe(1);
    expect(frequency[0]).toBe(0);
  });

  test('calculateDigitPercentages should return correct percentages', () => {
    const frequency = { 0: 0, 1: 1, 2: 1, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0, 9: 0 };
    const percentages = calculateDigitPercentages(frequency, 2);
    expect(percentages[1]).toBe(50);
    expect(percentages[2]).toBe(50);
    expect(percentages[0]).toBe(0);
  });
});
