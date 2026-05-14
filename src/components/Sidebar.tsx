
'use client';

import React from 'react';

interface SidebarProps {
  stats: {
    totalStake: number;
    totalPayout: number;
    noOfRuns: number;
    contractsLost: number;
    contractsWon: number;
    totalProfitLoss: number;
  };
  currency: string;
}

const Sidebar = ({ stats, currency }: SidebarProps) => {
  return (
    <div className="w-80 bg-slate-900 border-l border-slate-800 h-[calc(100vh-4rem)] sticky top-16 overflow-y-auto hidden lg:block">
      <div className="flex border-b border-slate-800">
        <Tab label="Summary" active />
        <Tab label="Transactions" />
        <Tab label="Journal" />
      </div>

      <div className="p-4 flex flex-col gap-4">
        <div className="bg-slate-950/50 backdrop-blur-sm p-8 rounded-xl border border-slate-800 min-h-[300px] flex flex-col items-center justify-center text-center">
           <div className="w-12 h-12 bg-cyan-500/10 rounded-full flex items-center justify-center mb-4 border border-cyan-500/20">
             <div className="w-2 h-2 bg-cyan-500 rounded-full animate-ping"></div>
           </div>
          <p className="text-xs text-slate-400 leading-relaxed max-w-[200px]">
            When you're ready to trade, hit <span className="text-cyan-400 font-bold">Run</span>. You'll be able to track your bot's performance here.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-x-8 gap-y-6 px-4 py-6 border-t border-slate-800">
          <Stat label="Total stake" value={`${stats.totalStake.toFixed(2)} ${currency}`} />
          <Stat label="Total payout" value={`${stats.totalPayout.toFixed(2)} ${currency}`} />
          <Stat label="No. of runs" value={stats.noOfRuns.toString()} />
          <Stat label="Contracts lost" value={stats.contractsLost.toString()} />
          <Stat label="Contracts won" value={stats.contractsWon.toString()} />
          <Stat
            label="Total profit/loss"
            value={`${stats.totalProfitLoss.toFixed(2)} ${currency}`}
            valueClass={stats.totalProfitLoss >= 0 ? 'text-cyan-400' : 'text-rose-500'}
          />
        </div>

        <button className="w-full py-3 bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 rounded-lg font-bold text-xs uppercase tracking-widest transition-all">
          Reset
        </button>
      </div>
    </div>
  );
};

const Tab = ({ label, active = false }: { label: string, active?: boolean }) => {
  return (
    <div className={`flex-1 py-3 text-center text-[10px] uppercase tracking-widest font-black cursor-pointer transition-all ${active ? 'border-b-2 border-cyan-500 text-cyan-400 bg-cyan-500/5' : 'text-slate-500 hover:text-slate-300'}`}>
      {label}
    </div>
  );
};

const Stat = ({ label, value, valueClass = 'text-slate-100' }: { label: string, value: string, valueClass?: string }) => {
  return (
    <div className="flex flex-col gap-1">
      <span className="text-[9px] uppercase font-bold text-slate-500 tracking-tighter flex items-center gap-1">
        {label}
        <span className="cursor-help text-slate-600">ⓘ</span>
      </span>
      <span className={`text-xs font-black tracking-tight ${valueClass}`}>{value}</span>
    </div>
  );
};

export default Sidebar;
