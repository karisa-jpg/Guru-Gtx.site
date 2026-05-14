
'use client';

import React from 'react';
import { BarChart2 } from 'lucide-react';

interface AnalysisToolProps {
  digitPercentages: Record<number, number>;
}

const AnalysisTool = ({ digitPercentages }: AnalysisToolProps) => {
  return (
    <div className="p-6 bg-slate-900/50 backdrop-blur-sm rounded-xl border border-slate-800 shadow-[0_4px_20px_rgba(0,0,0,0.3)]">
      <div className="flex items-center gap-2 mb-6">
        <BarChart2 className="text-cyan-400" />
        <h2 className="text-xl font-bold text-white neon-text">Digit Analysis Tool</h2>
      </div>

      <div className="flex items-end justify-between h-48 gap-2 px-2">
        {Object.entries(digitPercentages).map(([digit, percentage]) => (
          <div key={digit} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
            <div className="w-full bg-slate-800/50 rounded-t-lg relative group h-full flex items-end overflow-hidden border border-slate-800">
              <div
                className="w-full bg-gradient-to-t from-cyan-600 to-cyan-400 rounded-t-sm transition-all duration-700 ease-out group-hover:from-cyan-500 group-hover:to-cyan-300 shadow-[0_0_15px_rgba(6,182,212,0.3)]"
                style={{ height: `${percentage}%` }}
              >
                <div className="absolute -top-6 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity text-[10px] font-black bg-cyan-500 text-white px-2 py-0.5 rounded-full shadow-lg">
                  {percentage.toFixed(1)}%
                </div>
              </div>
            </div>
            <span className="text-[10px] font-black text-slate-500 group-hover:text-cyan-400 transition-colors">{digit}</span>
          </div>
        ))}
      </div>

      <div className="mt-6 pt-4 border-t border-slate-800 flex justify-between items-center text-[9px] text-slate-500 uppercase font-black tracking-widest">
        <span>0%</span>
        <span className="text-slate-600">Frequency (Last 100 Ticks)</span>
        <span>100%</span>
      </div>
    </div>
  );
};

export default AnalysisTool;
