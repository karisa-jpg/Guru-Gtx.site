
'use client';

import React from 'react';
import Link from 'next/link';
import { LayoutDashboard, Bot, Zap, BarChart2, BookOpen, Settings } from 'lucide-react';

const Header = () => {
  return (
    <header className="bg-[#0e0e0e] text-white border-b border-gray-800 px-4 h-16 flex items-center justify-between sticky top-0 z-50">
      <div className="flex items-center gap-8">
        <Link href="/" className="flex items-center gap-2">
          <div className="text-2xl font-black flex items-center gap-2 tracking-tighter">
            <span className="text-white">FX</span>
            <span className="text-cyan-400">Bot</span>
            <span className="text-white">Hub</span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          <NavItem icon={<LayoutDashboard size={18} />} label="Dashboard" href="/" active />
          <NavItem icon={<Bot size={18} />} label="Bot Builder" href="#" />
          <NavItem icon={<Zap size={18} />} label="Free Bots" href="#" />
          <NavItem icon={<BarChart2 size={18} />} label="Advanced Analysis Tool" href="#" />
          <div className="bg-cyan-950/50 border border-cyan-500/30 px-4 py-2 rounded ml-2 flex items-center gap-2 cursor-pointer text-cyan-400">
            <Bot size={18} />
            <span className="font-semibold text-sm">PREMIUM BOTS</span>
          </div>
          <NavItem icon={<BarChart2 size={18} />} label="Charts" href="#" />
          <NavItem icon={<BookOpen size={18} />} label="Tutorials" href="#" />
        </nav>
      </div>

      <div className="flex items-center gap-4">
        <button className="bg-cyan-600 hover:bg-cyan-500 px-6 py-2 rounded font-bold text-sm flex items-center gap-2 shadow-[0_0_15px_rgba(6,182,212,0.5)] transition-all">
          <Zap size={16} fill="white" />
          Run
        </button>
        <div className="bg-[#2a2a2a] px-4 py-2 rounded text-xs font-medium border border-gray-700">
          Bot is not running
        </div>
      </div>
    </header>
  );
};

const NavItem = ({ icon, label, href, active = false }: { icon: React.ReactNode, label: string, href: string, active?: boolean }) => {
  return (
    <Link
      href={href}
      className={`flex items-center gap-2 px-3 py-2 rounded transition-colors ${active ? 'bg-gray-800 text-white' : 'text-gray-400 hover:text-white'}`}
    >
      {icon}
      <span className="text-xs font-medium whitespace-nowrap">{label}</span>
    </Link>
  );
};

export default Header;
