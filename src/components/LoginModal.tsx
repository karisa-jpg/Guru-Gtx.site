
'use client';

import React from 'react';

const LoginModal = () => {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/80 backdrop-blur-md">
      <div className="bg-slate-900 p-12 rounded-3xl shadow-[0_0_50px_rgba(6,182,212,0.2)] border border-slate-800 max-w-md w-full mx-4 text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent"></div>

        <div className="text-4xl font-black mb-6 tracking-tighter">
            <span className="text-white">FX</span>
            <span className="text-cyan-400">Bot</span>
            <span className="text-white">Hub</span>
        </div>

        <h2 className="text-2xl font-bold text-white mb-4 neon-text">Access Required</h2>
        <p className="text-slate-400 mb-10 leading-relaxed text-sm">
          Join the elite ecosystem of automated trading. Securely connect your Deriv account to begin.
        </p>

        <button className="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-black py-4 px-8 rounded-2xl text-sm uppercase tracking-widest transition-all transform active:scale-95 shadow-[0_0_20px_rgba(6,182,212,0.4)]">
          Authorize Account
        </button>

        <p className="mt-6 text-[10px] text-slate-500 uppercase tracking-tight">
          By continuing, you agree to our <span className="text-cyan-500/50 cursor-pointer">Terms of Service</span>
        </p>
      </div>
    </div>
  );
};

export default LoginModal;
