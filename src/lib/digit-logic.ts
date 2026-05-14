
export const getLastDigit = (quote: number): number => {
  const str = quote.toString();
  return parseInt(str.charAt(str.length - 1));
};

export const calculateDigitFrequency = (ticks: number[]): Record<number, number> => {
  const frequency: Record<number, number> = {
    0: 0, 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0, 9: 0
  };

  ticks.forEach(tick => {
    const digit = getLastDigit(tick);
    if (digit >= 0 && digit <= 9) {
      frequency[digit]++;
    }
  });

  return frequency;
};

export const calculateDigitPercentages = (frequency: Record<number, number>, total: number): Record<number, number> => {
  const percentages: Record<number, number> = {};
  for (let i = 0; i <= 9; i++) {
    percentages[i] = total > 0 ? (frequency[i] / total) * 100 : 0;
  }
  return percentages;
};
