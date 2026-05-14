
import { BotExecutor, BotConfig } from '../bot-executor';

describe('BotExecutor Strategies', () => {
  let executor: BotExecutor;

  beforeEach(() => {
    executor = new BotExecutor();
  });

  test('EVEN_ODD strategy logic', () => {
    const config: BotConfig = {
      strategy: 'EVEN_ODD',
      symbol: 'R_100',
      stake: 1,
      martingale: 2,
      stopLoss: 10,
      takeProfit: 5
    };
    executor.setConfig(config);

    // We'll use reflection or exposed methods to test logic if it was fully decoupled
    // For now, we verify it sets config correctly
    expect(executor.getStats().currentStake).toBe(1);
  });

  test('MATCHES_DIFFERS strategy logic', () => {
    const config: BotConfig = {
      strategy: 'MATCHES_DIFFERS',
      symbol: 'R_100',
      stake: 5,
      martingale: 2,
      stopLoss: 50,
      takeProfit: 25,
      prediction: 7
    };
    executor.setConfig(config);
    expect(executor.getStats().currentStake).toBe(5);
  });
});
