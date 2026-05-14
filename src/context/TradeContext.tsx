
'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { derivApi } from '@/lib/deriv-api';
import { subscribeTicks, unsubscribeTicks } from '@/lib/trade-runner';
import { calculateDigitFrequency, calculateDigitPercentages } from '@/lib/digit-logic';

interface TradeContextType {
  isConnected: boolean;
  isAuthorized: boolean;
  balance: number;
  currency: string;
  ticks: number[];
  digitPercentages: Record<number, number>;
  stats: {
    totalStake: number;
    totalPayout: number;
    noOfRuns: number;
    contractsLost: number;
    contractsWon: number;
    totalProfitLoss: number;
  };
  connect: () => Promise<void>;
  authorize: (token: string) => Promise<void>;
}

const TradeContext = createContext<TradeContextType | undefined>(undefined);

export const TradeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isConnected, setIsConnected] = useState(false);
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [balance, setBalance] = useState(0);
  const [currency, setCurrency] = useState('USD');
  const [ticks, setTicks] = useState<number[]>([]);
  const [digitPercentages, setDigitPercentages] = useState<Record<number, number>>({
    0: 0, 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0, 9: 0
  });
  const [stats, setStats] = useState({
    totalStake: 0,
    totalPayout: 0,
    noOfRuns: 0,
    contractsLost: 0,
    contractsWon: 0,
    totalProfitLoss: 0,
  });

  const connect = useCallback(async () => {
    try {
      await derivApi.connect();
      setIsConnected(true);

      // Subscribe to public ticks for a default symbol
      subscribeTicks('R_100', (tick) => {
        setTicks((prev) => {
          const newTicks = [...prev, tick.quote].slice(-100);
          const freq = calculateDigitFrequency(newTicks);
          setDigitPercentages(calculateDigitPercentages(freq, newTicks.length));
          return newTicks;
        });
      });
    } catch (error) {
      console.error('Connection failed:', error);
    }
  }, []);

  const authorizeUser = useCallback(async (token: string) => {
    derivApi.onMessage('authorize', (data) => {
      if (!data.error) {
        setIsAuthorized(true);
        setBalance(parseFloat(data.authorize.balance));
        setCurrency(data.authorize.currency);
      }
    });
    derivApi.send({ authorize: token });
  }, []);

  useEffect(() => {
    connect();
    return () => {
      derivApi.disconnect();
    };
  }, [connect]);

  return (
    <TradeContext.Provider value={{
      isConnected,
      isAuthorized,
      balance,
      currency,
      ticks,
      digitPercentages,
      stats,
      connect,
      authorize: authorizeUser,
    }}>
      {children}
    </TradeContext.Provider>
  );
};

export const useTrade = () => {
  const context = useContext(TradeContext);
  if (context === undefined) {
    throw new Error('useTrade must be used within a TradeProvider');
  }
  return context;
};
