
'use client';

import React, { useState, useEffect } from 'react';
import { MessageSquare, X, Zap, TrendingUp, Search } from 'lucide-react';
import { aiScanner } from '@/lib/ai-agent-logic';

const AIAgent = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [signals, setSignals] = useState<any[]>([]);

  useEffect(() => {
    aiScanner.startScanning();
    aiScanner.onSignals((newSignals) => {
      setSignals(newSignals);
    });
  }, []);

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-8 right-8 z-50 w-16 h-16 bg-cyan-600 hover:bg-cyan-500 rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(6,182,212,0.6)] border-2 border-cyan-400 group transition-all transform hover:scale-110 active:scale-95"
      >
        <div className="absolute inset-0 rounded-full bg-cyan-400 animate-ping opacity-20 group-hover:opacity-40"></div>
        <MessageSquare className="text-white w-8 h-8 relative z-10" />
        <div className="absolute -top-1 -right-1 bg-rose-500 text-white text-[10px] font-black px-1.5 py-0.5 rounded-full border border-white">
          AI
        </div>
      </button>

      {/* Sidebar Panel */}
      <div className={`fixed top-0 right-0 h-full w-80 bg-slate-900 border-l border-cyan-500/30 z-[60] shadow-[-10px_0_30px_rgba(0,0,0,0.5)] transition-transform duration-500 ease-in-out transform ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="p-6 h-full flex flex-col">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-2">
              <Zap className="text-cyan-400 w-5 h-5" />
              <h2 className="text-xl font-black text-white tracking-tight">FXBotHub <span className="text-cyan-400">AI</span></h2>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-slate-500 hover:text-white transition-colors">
              <X size={20} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto custom-scrollbar space-y-6">
             <section>
                <h3 className="text-[10px] uppercase font-black text-slate-500 tracking-widest mb-4 flex items-center gap-2">
                   <TrendingUp size={12} className="text-cyan-500" />
                   Real-time Signals
                </h3>
                <div className="space-y-3">
                  {signals.map((signal, i) => (
                    <div key={i} className="bg-slate-950 border border-slate-800 p-3 rounded-xl hover:border-cyan-500/30 transition-colors group">
                       <div className="flex justify-between items-start mb-1">
                          <span className="text-xs font-bold text-slate-300">{signal.symbol}</span>
                          <span className="text-[10px] font-black text-cyan-400 bg-cyan-400/10 px-1.5 py-0.5 rounded">{signal.strength}%</span>
                       </div>
                       <div className="flex justify-between items-center">
                          <span className={`text-sm font-black ${signal.type === 'CALL' || signal.type === 'EVEN' ? 'text-cyan-400' : 'text-rose-500'}`}>
                            {signal.type}
                          </span>
                          <span className="text-[8px] text-slate-600 font-bold uppercase">{new Date(signal.timestamp).toLocaleTimeString()}</span>
                       </div>
                    </div>
                  ))}
                  {signals.length === 0 && (
                    <p className="text-[10px] text-slate-600 italic">Scanning market for opportunities...</p>
                  )}
                </div>
             </section>

             <section className="bg-cyan-950/20 border border-cyan-500/20 rounded-2xl p-4">
                <h3 className="text-xs font-black text-cyan-400 mb-2 flex items-center gap-2">
                   <Search size={14} />
                   Strategy Recommendation
                </h3>
                <p className="text-[10px] text-slate-400 leading-relaxed">
                   Currently detecting high volatility on V100. Recommend using <span className="text-white font-bold">Digit Differs</span> with prediction 5.
                </p>
             </section>
          </div>

          <div className="mt-6 pt-6 border-t border-slate-800">
             <button className="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-black py-3 rounded-xl text-xs uppercase tracking-widest transition-all">
                Execute Recommended
             </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default AIAgent;
