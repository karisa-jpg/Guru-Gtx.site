
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import BotSelector from "@/components/BotSelector";
import AnalysisTool from "@/components/AnalysisTool";
import LoginModal from "@/components/LoginModal";

export default function Home() {
  // Mock state for demo
  const stats = {
    totalStake: 0.0,
    totalPayout: 0.0,
    noOfRuns: 0,
    contractsLost: 0,
    contractsWon: 0,
    totalProfitLoss: 0.0,
  };

  const digitPercentages = {
    0: 10, 1: 12, 2: 8, 3: 15, 4: 5, 5: 20, 6: 10, 7: 5, 8: 10, 9: 5
  };

  const isLoggedIn = false;

  return (
    <main className="min-h-screen bg-slate-950 text-slate-200 flex flex-col">
      <Header />

      <div className="flex flex-1 relative overflow-hidden">
        <div className="flex-1 overflow-y-auto custom-scrollbar">
          <BotSelector />
          <div className="px-6 pb-6">
            <AnalysisTool digitPercentages={digitPercentages} />
          </div>
        </div>

        <Sidebar stats={stats} currency="USD" />

        {!isLoggedIn && <LoginModal />}
      </div>

      <footer className="bg-slate-900 border-t border-slate-800 py-2 px-4 text-[10px] text-slate-500 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-full bg-green-500"></div>
            <span>Connected</span>
          </div>
          <span>2026-05-14 03:25:00 GMT</span>
        </div>
        <div className="flex items-center gap-4 uppercase font-bold tracking-widest">
           <span>Risk Disclaimer</span>
           <span>EN</span>
        </div>
      </footer>
    </main>
  );
}
