
export interface RiskParams {
  balance: number;
  riskPercentage: number; // e.g., 1 for 1%
  martingaleMultiplier: number;
  stopLoss: number;
  takeProfit: number;
}

export const calculateStake = (balance: number, riskPercentage: number): number => {
  return (balance * riskPercentage) / 100;
};

export const calculateNextMartingaleStake = (currentStake: number, multiplier: number): number => {
  return currentStake * multiplier;
};

export const shouldStopTrading = (totalProfitLoss: number, stopLoss: number, takeProfit: number): boolean => {
  if (totalProfitLoss <= -stopLoss) return true;
  if (totalProfitLoss >= takeProfit) return true;
  return false;
};
