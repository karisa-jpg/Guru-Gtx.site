
'use client';

import React from 'react';
import { Bot, Play, Info } from 'lucide-react';

interface Strategy {
  id: string;
  name: string;
  description: string;
  type: string;
}

const strategies: Strategy[] = [
  { id: '1', name: 'Rise/Fall Bot', description: 'Standard market trend strategy. Predict if the price will rise or fall.', type: 'RISE_FALL' },
  { id: '2', name: 'Over/Under Bot', description: 'Predict if the last digit will be over or under your chosen target.', type: 'OVER_UNDER' },
  { id: '3', name: 'Matches/Differs Bot', description: 'Predict if the last digit will match or differ from your prediction.', type: 'MATCHES_DIFFERS' },
  { id: '4', name: 'Even/Odd Bot', description: 'Predict if the exit digit will be an even or odd number.', type: 'EVEN_ODD' },
  { id: '5', name: 'Trend Master', description: 'AI-enhanced strategy following volatility trends.', type: 'RISE_FALL' },
  { id: '6', name: 'Digit Sniper', description: 'High-frequency digit analysis for precision entries.', type: 'MATCHES_DIFFERS' },
];

const BotSelector = () => {
  return (
    <div className="p-6">
      <div className="flex items-center gap-2 mb-6">
        <Bot className="text-cyan-500" />
        <h2 className="text-xl font-bold text-white neon-text">Free Trading Bots</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {strategies.map((strategy) => (
          <div key={strategy.id} className="bg-slate-900/50 backdrop-blur-sm p-6 rounded-xl border border-slate-800 hover:border-cyan-500/50 transition-all group shadow-[0_4px_20px_rgba(0,0,0,0.3)]">
            <div className="flex justify-between items-start mb-4">
              <h3 className="font-bold text-lg text-slate-100 group-hover:text-cyan-400 transition-colors">{strategy.name}</h3>
              <div className="bg-slate-800 p-1 rounded-full cursor-help">
                <Info size={14} className="text-slate-400" />
              </div>
            </div>
            <p className="text-sm text-slate-400 mb-6">{strategy.description}</p>
            <button className="w-full bg-cyan-600/10 hover:bg-cyan-600 border border-cyan-500/30 text-cyan-400 hover:text-white py-2.5 rounded-lg flex items-center justify-center gap-2 font-bold text-sm transition-all">
              <Play size={14} fill="currentColor" />
              Select Bot
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BotSelector;
