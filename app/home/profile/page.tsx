"use client";

import { Share2, CheckCircle2, Target, Clock, Flame, Calendar, BrainCircuit, Zap, Trophy, Medal, Code2 } from "lucide-react";

export default function ProfilePage() {
  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-12">
      
      {/* 1. Hero Banner */}
      <div className="bg-gradient-to-r from-white to-green-50/80 rounded-[32px] p-8 border border-slate-100 shadow-sm relative overflow-hidden flex flex-col sm:flex-row items-center gap-8">
        
        {/* Soft background glow */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-64 h-64 bg-[#55C602]/10 blur-3xl rounded-full pointer-events-none"></div>

        {/* Avatar & Badge */}
        <div className="relative z-10 flex-shrink-0">
          <div className="w-32 h-32 rounded-[2rem] p-1 bg-white shadow-md border border-slate-100 relative">
            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Alex" alt="Alex Rivera" className="w-full h-full rounded-[1.75rem] bg-slate-100 object-cover" />
            
            {/* Gold Tier Badge */}
            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-[#F59E0B] text-white text-[10px] font-black px-3 py-1.5 rounded-full flex items-center gap-1 shadow-md border-2 border-white whitespace-nowrap">
              <StarIcon className="w-3 h-3 fill-white" /> GOLD TIER
            </div>
          </div>
        </div>

        {/* User Info & Progress */}
        <div className="flex-1 text-center sm:text-left relative z-10 w-full">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-4">
            <div>
              <h1 className="text-3xl font-black text-slate-900 tracking-tight flex items-baseline gap-3">
                Alex Rivera <span className="text-sm font-bold text-slate-500">@alex_codes_stuff</span>
              </h1>
            </div>
            <div className="flex items-center justify-center sm:justify-start gap-3">
              <button className="bg-white hover:bg-slate-50 text-slate-700 px-6 py-2.5 rounded-full font-bold text-sm transition-colors shadow-sm border border-slate-200 active:scale-95">
                Edit Profile
              </button>
              <button className="bg-[#2E6B01] hover:bg-[#245201] text-white p-2.5 rounded-full transition-colors shadow-md shadow-[#2E6B01]/20 active:scale-95">
                <Share2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="max-w-md mx-auto sm:mx-0">
            <div className="flex items-center justify-between text-[11px] font-black text-slate-500 uppercase tracking-widest mb-2">
              <span>Level 12 Apprentice</span>
              <span className="text-[#2E6B01]">2,450 / 3,000 XP</span>
            </div>
            <div className="w-full h-3.5 bg-slate-200/60 rounded-full overflow-hidden">
              <div className="w-[82%] h-full bg-[#55C602] rounded-full relative">
                <div className="absolute top-0 left-0 w-full h-1/2 bg-white/20"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Performance Overview */}
      <section>
        <h3 className="font-bold text-xl text-slate-900 mb-6">Performance Overview</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Card 1: Problems Solved */}
          <div className="bg-white rounded-[24px] p-6 shadow-sm border border-slate-100 border-b-4 border-b-[#55C602] flex flex-col justify-between">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 rounded-full bg-green-50 border border-green-100 flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5 text-[#2E6B01]" />
              </div>
              <span className="text-xs font-bold text-[#55C602]">+12 this week</span>
            </div>
            <div>
              <h4 className="text-4xl font-black text-slate-900 mb-1">142</h4>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Problems Solved</p>
            </div>
          </div>

          {/* Card 2: Accuracy */}
          <div className="bg-white rounded-[24px] p-6 shadow-sm border border-slate-100 border-b-4 border-b-blue-500 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center">
                <Target className="w-5 h-5 text-blue-500" />
              </div>
              <span className="text-xs font-bold text-blue-500">Top 5%</span>
            </div>
            <div>
              <h4 className="text-4xl font-black text-slate-900 mb-1">94.2%</h4>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Accuracy</p>
            </div>
          </div>

          {/* Card 3: Avg Time */}
          <div className="bg-white rounded-[24px] p-6 shadow-sm border border-slate-100 border-b-4 border-b-orange-400 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 rounded-full bg-orange-50 border border-orange-100 flex items-center justify-center">
                <Clock className="w-5 h-5 text-orange-600" />
              </div>
              <span className="text-xs font-bold text-orange-500">-5% avg</span>
            </div>
            <div>
              <h4 className="text-4xl font-black text-slate-900 mb-1">18m</h4>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Avg Time</p>
            </div>
          </div>

          {/* Card 4: Streak */}
          <div className="bg-white rounded-[24px] p-6 shadow-sm border border-slate-100 border-b-4 border-b-red-500 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 rounded-full bg-red-50 border border-red-100 flex items-center justify-center">
                <Flame className="w-5 h-5 text-red-500 fill-red-500/20" />
              </div>
              <span className="text-xs font-bold text-red-500">Personal Best</span>
            </div>
            <div>
              <h4 className="text-4xl font-black text-slate-900 mb-1">24 Days</h4>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Streak</p>
            </div>
          </div>

        </div>
      </section>

      {/* 3. Unlocked Achievements */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-bold text-xl text-slate-900">Unlocked Achievements</h3>
          <button className="text-[#2E6B01] hover:text-[#55C602] text-sm font-bold transition-colors">
            View All
          </button>
        </div>
        
        <div className="flex items-center gap-6 overflow-x-auto pb-4 scrollbar-hide snap-x">
          
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 min-w-[140px] flex flex-col items-center text-center snap-center">
            <div className="w-14 h-14 rounded-full bg-orange-500 flex items-center justify-center mb-4 shadow-md shadow-orange-500/20">
              <Calendar className="w-6 h-6 text-white" />
            </div>
            <span className="font-bold text-slate-800 text-sm">Daily Master</span>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 min-w-[140px] flex flex-col items-center text-center snap-center">
            <div className="w-14 h-14 rounded-full bg-[#2E6B01] flex items-center justify-center mb-4 shadow-md shadow-[#2E6B01]/20">
              <BrainCircuit className="w-6 h-6 text-white" />
            </div>
            <span className="font-bold text-slate-800 text-sm">Recursion Ninja</span>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 min-w-[140px] flex flex-col items-center text-center snap-center">
            <div className="w-14 h-14 rounded-full bg-blue-500 flex items-center justify-center mb-4 shadow-md shadow-blue-500/20">
              <Zap className="w-6 h-6 text-white fill-white" />
            </div>
            <span className="font-bold text-slate-800 text-sm">Speed Demon</span>
          </div>

          {/* Locked Achievement */}
          <div className="bg-slate-50/50 rounded-3xl p-6 shadow-sm border border-slate-100 border-dashed min-w-[140px] flex flex-col items-center text-center snap-center opacity-60">
            <div className="w-14 h-14 rounded-full bg-slate-200 flex items-center justify-center mb-4 border border-slate-300 border-dashed">
              <Trophy className="w-6 h-6 text-slate-400" />
            </div>
            <span className="font-bold text-slate-400 text-sm">Top 1%</span>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 min-w-[140px] flex flex-col items-center text-center snap-center">
            <div className="w-14 h-14 rounded-full bg-yellow-500 flex items-center justify-center mb-4 shadow-md shadow-yellow-500/20">
              <Medal className="w-6 h-6 text-white" />
            </div>
            <span className="font-bold text-slate-800 text-sm">Beta Tester</span>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 min-w-[140px] flex flex-col items-center text-center snap-center">
            <div className="w-14 h-14 rounded-full bg-red-600 flex items-center justify-center mb-4 shadow-md shadow-red-600/20">
              <Code2 className="w-6 h-6 text-white" />
            </div>
            <span className="font-bold text-slate-800 text-sm">Refactor King</span>
          </div>

        </div>
      </section>

      {/* 4. Recent Activity */}
      <section>
        <h3 className="font-bold text-xl text-slate-900 mb-6">Recent Activity</h3>
        
        <div className="relative pl-6 before:absolute before:inset-y-0 before:left-6 before:w-[2px] before:bg-slate-100 space-y-8">
          
          <div className="relative">
            <div className="absolute top-1.5 -left-[5px] w-3 h-3 bg-[#55C602] border-2 border-white rounded-full z-10 shadow-sm"></div>
            <div className="bg-white p-6 rounded-[24px] border border-slate-100 shadow-sm ml-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h4 className="font-bold text-slate-800 text-[15px] mb-1">Completed Challenge: "Binary Search Tree Validation"</h4>
                <p className="text-sm font-medium text-slate-500">Earned 50 XP and +2% Accuracy boost</p>
              </div>
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest whitespace-nowrap">
                2 HOURS AGO
              </span>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}

// Helper SVG component
function StarIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}