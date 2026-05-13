"use client"; 

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  Home, Code2, BrainCircuit, Gamepad2, Trophy, 
  TerminalSquare, Users, CheckSquare, User, Search, Bell, Zap, Medal
} from "lucide-react";

export default function HomeLayout({ children }: { children: React.ReactNode }) {
  // Get the current URL path to handle active states dynamically
  const pathname = usePathname();

  return (
    <div className="flex h-screen bg-[#F8F9FA] overflow-hidden selection:bg-[#55C602] selection:text-white">
      
      {/* LEFT SIDEBAR */}
      <aside className="w-[280px] bg-white border-r border-slate-200 flex flex-col h-full z-20 flex-shrink-0">
        
        {/* Logo */}
        <div className="p-8 pb-6">
          <Link href="/" className="text-[#2E6B01] text-2xl font-black tracking-tighter">
            AlgoQuest
          </Link>
          <p className="text-slate-500 text-xs font-bold mt-1">Level 12 Apprentice</p>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 px-4 space-y-1 overflow-y-auto pb-4">
          
          <Link 
            href="/home" 
            className={`flex items-center gap-3 px-4 py-3.5 rounded-2xl font-bold transition-colors ${
              pathname === "/home" 
                ? "bg-green-50 text-[#2E6B01]" 
                : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
            }`}
          >
            <Home className="w-5 h-5" /> Home
          </Link>
          
          <Link 
            href="/home/dsa" 
            className={`flex items-center gap-3 px-4 py-3.5 rounded-2xl font-bold transition-colors ${
              pathname === "/home/dsa" 
                ? "bg-green-50 text-[#2E6B01]" 
                : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
            }`}
          >
            <Code2 className="w-5 h-5" /> DSA
          </Link>
          
          <Link 
            href="/home/ai_ml" 
            className={`flex items-center gap-3 px-4 py-3.5 rounded-2xl font-bold transition-colors ${
              pathname === "/home/ai_ml" 
                ? "bg-green-50 text-[#2E6B01]" 
                : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
            }`}
          >
            <BrainCircuit className="w-5 h-5" /> AI/ML
          </Link>

          <Link href="#" className="flex items-center gap-3 text-slate-600 hover:bg-slate-50 hover:text-slate-900 px-4 py-3.5 rounded-2xl font-bold transition-colors">
            <Gamepad2 className="w-5 h-5" /> Games
          </Link>

          <Link 
            href="/home/leaderboard" 
            className={`flex items-center gap-3 px-4 py-3.5 rounded-2xl font-bold transition-colors ${
              pathname === "/home/leaderboard" 
                ? "bg-green-50 text-[#2E6B01]" 
                : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
            }`}
          >
            <Trophy className="w-5 h-5" /> Leaderboard
          </Link>

          <Link 
            href="/home/code_generator" 
            className={`flex items-center gap-3 px-4 py-3.5 rounded-2xl font-bold transition-colors ${
              pathname === "/home/code_generator" 
                ? "bg-green-50 text-[#2E6B01]" 
                : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
            }`}
          >
            <TerminalSquare className="w-5 h-5" /> Code Generator
          </Link>

          <Link 
            href="/home/friends" 
            className={`flex items-center gap-3 px-4 py-3.5 rounded-2xl font-bold transition-colors ${
              pathname === "/home/friends" 
                ? "bg-green-50 text-[#2E6B01]" 
                : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
            }`}
          >
            <Users className="w-5 h-5" /> Friends
          </Link>

          <Link 
            href="/home/tasks" 
            className={`flex items-center gap-3 px-4 py-3.5 rounded-2xl font-bold transition-colors ${
              pathname === "/home/tasks" 
                ? "bg-green-50 text-[#2E6B01]" 
                : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
            }`}
          >
            <CheckSquare className="w-5 h-5" /> Tasks
          </Link>

          {/* Dynamic Profile Sidebar Link */}
          <Link 
            href="/home/profile" 
            className={`flex items-center gap-3 px-4 py-3.5 rounded-2xl font-bold transition-colors ${
              pathname === "/home/profile" 
                ? "bg-green-50 text-[#2E6B01]" 
                : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
            }`}
          >
            <User className="w-5 h-5" /> Profile
          </Link>
        </nav>

        {/* Bottom Action */}
        <div className="p-6 mt-auto">
          <button className="w-full bg-[#2E6B01] hover:bg-[#245201] text-white font-bold py-4 rounded-2xl transition-colors shadow-lg shadow-[#2E6B01]/20 flex items-center justify-center gap-2">
            <Zap className="w-5 h-5 fill-white" /> Start Daily Quest
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <div className="flex-1 flex flex-col h-full overflow-hidden bg-white/50">
        
        {/* Top Header */}
        <header className="h-24 px-8 flex items-center justify-between z-10 border-b border-slate-200/60 bg-[#F8F9FA]">
          
          {/* Left Side: Search & Inner Nav */}
          <div className="flex items-center gap-8 flex-1">
            
            <div className="relative w-full max-w-[480px]">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search paths, friends, or quests..." 
                className="w-full bg-slate-200/60 border-none pl-12 pr-28 py-3.5 rounded-full text-slate-800 placeholder:text-slate-500 font-bold focus:ring-2 focus:ring-[#55C602]/50 outline-none transition-all"
              />
              <div className="absolute right-1.5 top-1/2 -translate-y-1/2 bg-[#F8F9FA] shadow-sm border border-slate-200/50 rounded-full px-4 py-2 text-sm font-bold text-slate-600 cursor-pointer hover:bg-white transition-colors">
                Quests
              </div>
            </div>

            <nav className="hidden xl:flex items-center gap-8 h-24">
              <Link href="#" className="text-slate-600 hover:text-slate-900 font-bold text-[15px] transition-colors">
                Logic Duel
              </Link>
              
              <Link 
                href="/home/activity" 
                className={`font-bold text-[15px] relative h-full flex items-center transition-colors group ${
                  pathname === "/home/activity" 
                    ? "text-[#55C602]" 
                    : "text-slate-600 hover:text-[#55C602]"
                }`}
              >
                Activity
                <div className={`absolute bottom-0 left-0 w-full h-1 rounded-t-full transition-all duration-300 ${
                  pathname === "/home/activity" 
                    ? "bg-[#55C602] opacity-100" 
                    : "bg-[#55C602] opacity-0 group-hover:opacity-50"
                }`}></div>
              </Link>
            </nav>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-5">
            <button className="text-slate-500 hover:text-slate-800 transition-colors hidden md:block">
              <Bell className="w-[22px] h-[22px]" />
            </button>
            <button className="text-slate-500 hover:text-slate-800 transition-colors hidden md:block">
              <Medal className="w-[22px] h-[22px]" />
            </button>
            
            <button className="w-10 h-10 bg-[#111827] border-2 border-[#55C602] rounded-full flex items-center justify-center shadow-sm hover:scale-105 transition-transform">
              <div className="w-4 h-4 border border-yellow-500 text-yellow-500 rounded-full flex items-center justify-center text-[8px] font-black">S</div>
            </button>

            <div className="bg-[#6EED48] text-[#111827] px-4 py-2 rounded-full font-black text-sm flex items-center gap-2 shadow-sm">
              <Medal className="w-4 h-4" /> XP: 2,450
            </div>

            <button className="text-slate-500 hover:text-slate-800 transition-colors">
              <Bell className="w-[22px] h-[22px]" />
            </button>

            {/* Dynamic Top Bar Avatar (Glowing when hovered or active) */}
            <Link 
              href="/home/profile"
              className={`w-10 h-10 rounded-full border-2 shadow-sm overflow-hidden bg-slate-200 transition-all duration-300 block 
                ${pathname === "/home/profile" 
                  ? "border-[#55C602] shadow-[0_0_12px_rgba(85,198,2,0.5)] scale-105" 
                  : "border-slate-200 hover:border-[#55C602] hover:shadow-[0_0_12px_rgba(85,198,2,0.5)] hover:scale-105"
                }`}
            >
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Alex" alt="User Avatar" className="w-full h-full object-cover" />
            </Link>
          </div>
        </header>

        {/* Scrollable Page Content */}
        <main className="flex-1 overflow-y-auto px-8 pb-12 pt-8">
          <div className="max-w-[1400px] mx-auto">
             {children}
          </div>
        </main>

      </div>
    </div>
  );
}