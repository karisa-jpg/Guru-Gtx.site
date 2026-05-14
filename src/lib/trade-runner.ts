
import { derivApi } from './deriv-api';

export const subscribeTicks = (symbol: string, callback: (tick: any) => void) => {
  derivApi.onMessage('tick', (data) => {
    if (data.tick && data.tick.symbol === symbol) {
      callback(data.tick);
    }
  });

  derivApi.send({
    ticks: symbol,
    subscribe: 1,
  });
};

export const unsubscribeTicks = (symbol: string) => {
  derivApi.send({
    forget_all: 'ticks',
  });
};

export interface BuyContractParams {
  amount: number;
  basis: 'stake' | 'payout';
  contract_type: string;
  currency: string;
  duration: number;
  duration_unit: string;
  symbol: string;
  barrier?: string;
}

export const buyContract = (params: BuyContractParams): Promise<any> => {
  return new Promise((resolve, reject) => {
    // First get a proposal
    derivApi.onMessage('proposal', (data) => {
      if (data.error) {
        reject(data.error);
        return;
      }

      // Then buy the contract using the proposal id
      derivApi.onMessage('buy', (buyData) => {
        if (buyData.error) {
          reject(buyData.error);
        } else {
          resolve(buyData.buy);
        }
      });

      derivApi.send({
        buy: data.proposal.id,
        price: data.proposal.ask_price,
      });
    });

    derivApi.send({
      proposal: 1,
      ...params,
    });
  });
};
