"use client";

import { ChevronUp, ChevronDown, Minus, Crown, ChevronLeft, ChevronRight } from "lucide-react";

export default function LeaderboardPage() {
  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-12">
      
      {/* TOP 3 PODIUM SECTION */}
      <div className="flex justify-center items-end gap-4 md:gap-8 pt-16 px-4">
        
        {/* RANK 2 - Silver */}
        <div className="relative w-full max-w-[220px] bg-white rounded-[32px] pt-12 pb-6 px-4 text-center shadow-sm border border-slate-100 flex-1 order-1">
          <div className="absolute -top-14 left-1/2 -translate-x-1/2">
            <div className="w-24 h-24 rounded-full border-4 border-[#E2E8F0] shadow-xl overflow-hidden bg-slate-200">
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Byte" alt="ByteWizard" className="w-full h-full object-cover bg-slate-800" />
            </div>
            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-8 h-8 bg-[#94A3B8] text-white font-black rounded-full flex items-center justify-center border-2 border-white shadow-sm">
              2
            </div>
          </div>
          <h3 className="font-bold text-slate-900 text-lg">ByteWizard</h3>
          <p className="text-xs font-bold text-slate-400 mb-2">Silver Tier</p>
          <p className="font-black text-[#2E6B01] text-lg">18,240 XP</p>
        </div>

        {/* RANK 1 - Gold */}
        <div className="relative w-full max-w-[260px] bg-white rounded-[40px] pt-16 pb-8 px-4 text-center shadow-lg border border-yellow-100 flex-1 order-2 z-10 mb-4 md:mb-8 scale-105">
          <div className="absolute -top-20 left-1/2 -translate-x-1/2">
            <Crown className="w-8 h-8 text-yellow-500 fill-yellow-500 absolute -top-8 left-1/2 -translate-x-1/2 drop-shadow-md" />
            <div className="w-32 h-32 rounded-full border-[6px] border-[#F59E0B] shadow-2xl overflow-hidden bg-slate-200">
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Queen" alt="AlgoQueen" className="w-full h-full object-cover bg-blue-900" />
            </div>
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-10 h-10 bg-[#F59E0B] text-white font-black text-lg rounded-full flex items-center justify-center border-2 border-white shadow-md">
              1
            </div>
          </div>
          <h3 className="font-black text-slate-900 text-2xl mt-2">AlgoQueen</h3>
          <p className="text-sm font-bold text-yellow-500 mb-3">Gold Tier</p>
          <p className="font-black text-[#2E6B01] text-2xl">24,500 XP</p>
        </div>

        {/* RANK 3 - Bronze */}
        <div className="relative w-full max-w-[220px] bg-white rounded-[32px] pt-12 pb-6 px-4 text-center shadow-sm border border-slate-100 flex-1 order-3">
          <div className="absolute -top-14 left-1/2 -translate-x-1/2">
            <div className="w-24 h-24 rounded-full border-4 border-[#FED7AA] shadow-xl overflow-hidden bg-slate-200">
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Beast" alt="BinaryBeast" className="w-full h-full object-cover bg-red-900" />
            </div>
            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-8 h-8 bg-[#D97706] text-white font-black rounded-full flex items-center justify-center border-2 border-white shadow-sm">
              3
            </div>
          </div>
          <h3 className="font-bold text-slate-900 text-lg">BinaryBeast</h3>
          <p className="text-xs font-bold text-slate-400 mb-2">Bronze Tier</p>
          <p className="font-black text-[#2E6B01] text-lg">15,900 XP</p>
        </div>

      </div>

      {/* FILTER TOGGLE */}
      <div className="flex justify-center mb-4">
        <div className="bg-slate-100/80 p-1.5 rounded-full inline-flex items-center border border-slate-200/50">
          <button className="bg-white px-8 py-2.5 rounded-full font-bold text-sm text-[#2E6B01] shadow-sm">
            Global
          </button>
          <button className="px-8 py-2.5 rounded-full font-bold text-sm text-slate-500 hover:text-slate-800 transition-colors">
            Friends
          </button>
        </div>
      </div>

      {/* TABLE SECTION */}
      <div className="bg-white rounded-[32px] shadow-sm border border-slate-100 overflow-hidden">
        
        {/* Table Header */}
        <div className="grid grid-cols-12 gap-4 px-8 py-6 border-b border-slate-100 bg-slate-50/50">
          <div className="col-span-2 text-[11px] font-black text-slate-500 uppercase tracking-widest">Rank</div>
          <div className="col-span-4 text-[11px] font-black text-slate-500 uppercase tracking-widest">Learner</div>
          <div className="col-span-2 text-[11px] font-black text-slate-500 uppercase tracking-widest">Tier</div>
          <div className="col-span-2 text-[11px] font-black text-slate-500 uppercase tracking-widest text-center">Solved</div>
          <div className="col-span-2 text-[11px] font-black text-slate-500 uppercase tracking-widest text-right">Experience</div>
        </div>

        {/* Table Body */}
        <div className="flex flex-col">
          
          {/* Row 4 */}
          <div className="grid grid-cols-12 gap-4 px-8 py-4 items-center border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
            <div className="col-span-2 flex items-center gap-2">
              <span className="font-black text-slate-800 text-lg">4</span>
              <ChevronUp className="w-4 h-4 text-[#55C602]" strokeWidth={3} />
            </div>
            <div className="col-span-4 flex items-center gap-4">
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Code" className="w-10 h-10 rounded-full bg-slate-100" />
              <span className="font-bold text-slate-900">CodeCracker</span>
            </div>
            <div className="col-span-2">
              <span className="bg-slate-100 text-slate-500 text-[10px] font-black px-2.5 py-1 rounded-md uppercase tracking-widest">Bronze</span>
            </div>
            <div className="col-span-2 text-center font-bold text-slate-600">425</div>
            <div className="col-span-2 text-right font-black text-slate-900">12,450</div>
          </div>

          {/* Row 5 (YOU - Highlighted) */}
          <div className="grid grid-cols-12 gap-4 px-8 py-4 items-center bg-[#f0fdf4] border-b border-green-100/50">
            <div className="col-span-2 flex items-center gap-2">
              <span className="font-black text-[#2E6B01] text-lg">5</span>
              <Minus className="w-4 h-4 text-slate-400" strokeWidth={3} />
            </div>
            <div className="col-span-4 flex items-center gap-4">
              <div className="relative">
                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Alex" className="w-10 h-10 rounded-full border-2 border-[#55C602]" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-[#55C602] rounded-full border-2 border-white"></div>
              </div>
              <div className="flex flex-col">
                <span className="font-black text-slate-900 leading-tight">You</span>
                <span className="text-[10px] font-black text-[#55C602] uppercase tracking-widest">Level 12</span>
              </div>
            </div>
            <div className="col-span-2">
              <span className="bg-[#2E6B01]/10 text-[#2E6B01] text-[10px] font-black px-2.5 py-1 rounded-md uppercase tracking-widest">Bronze</span>
            </div>
            <div className="col-span-2 text-center font-bold text-[#2E6B01]">389</div>
            <div className="col-span-2 text-right font-black text-[#2E6B01]">10,820</div>
          </div>

          {/* Row 6 */}
          <div className="grid grid-cols-12 gap-4 px-8 py-4 items-center border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
            <div className="col-span-2 flex items-center gap-2">
              <span className="font-black text-slate-800 text-lg">6</span>
              <ChevronDown className="w-4 h-4 text-red-500" strokeWidth={3} />
            </div>
            <div className="col-span-4 flex items-center gap-4">
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Diva" className="w-10 h-10 rounded-full bg-slate-100" />
              <span className="font-bold text-slate-900">DataDiva</span>
            </div>
            <div className="col-span-2">
              <span className="bg-slate-100 text-slate-500 text-[10px] font-black px-2.5 py-1 rounded-md uppercase tracking-widest">Bronze</span>
            </div>
            <div className="col-span-2 text-center font-bold text-slate-600">350</div>
            <div className="col-span-2 text-right font-black text-slate-900">9,940</div>
          </div>

          {/* Row 7 */}
          <div className="grid grid-cols-12 gap-4 px-8 py-4 items-center hover:bg-slate-50/50 transition-colors">
            <div className="col-span-2 flex items-center gap-2">
              <span className="font-black text-slate-800 text-lg">7</span>
              <ChevronUp className="w-4 h-4 text-[#55C602]" strokeWidth={3} />
            </div>
            <div className="col-span-4 flex items-center gap-4">
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Loop" className="w-10 h-10 rounded-full bg-slate-100" />
              <span className="font-bold text-slate-900">LoopMaster</span>
            </div>
            <div className="col-span-2">
              <span className="bg-slate-100 text-slate-500 text-[10px] font-black px-2.5 py-1 rounded-md uppercase tracking-widest">Bronze</span>
            </div>
            <div className="col-span-2 text-center font-bold text-slate-600">312</div>
            <div className="col-span-2 text-right font-black text-slate-900">8,150</div>
          </div>

        </div>

        {/* Table Pagination / Footer */}
        <div className="bg-slate-100/50 px-8 py-4 border-t border-slate-100 flex items-center justify-between">
          <p className="text-xs font-bold text-slate-500">
            Viewing 1-7 of 12,450 learners
          </p>
          <div className="flex gap-2">
            <button className="w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-400 hover:text-slate-700 hover:border-slate-300 transition-colors">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button className="w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-600 hover:text-slate-900 hover:border-slate-300 transition-colors shadow-sm">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* BOTTOM CARDS ROW */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
        {/* Weekend Challenge */}
        <div className="bg-[#2E6B01] rounded-[32px] p-6 text-white shadow-lg shadow-[#2E6B01]/20 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#55C602] blur-3xl opacity-20 rounded-full pointer-events-none translate-x-1/3 -translate-y-1/3"></div>
          <div className="relative z-10">
            <h4 className="font-black text-xl mb-2">Weekend Challenge</h4>
            <p className="text-green-100 text-sm font-medium">Solve 10 Medium algorithms to earn 2x XP multipliers.</p>
          </div>
          <button className="mt-6 bg-white hover:bg-slate-50 text-[#2E6B01] w-max px-6 py-2 rounded-full font-bold text-sm transition-colors active:scale-95">
            Opt In
          </button>
        </div>

        {/* Global Percentile */}
        <div className="bg-white rounded-[32px] p-6 border border-slate-100 shadow-sm flex flex-col justify-between">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Global Percentile</p>
          <div>
            <h4 className="font-black text-4xl text-slate-900">Top 15%</h4>
            <p className="text-slate-500 font-medium text-sm mt-1">You advanced 2% this week!</p>
          </div>
        </div>

        {/* Daily Streak */}
        <div className="bg-white rounded-[32px] p-6 border border-slate-100 shadow-sm flex flex-col justify-between">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Daily Streak</p>
          <div>
            <div className="flex items-baseline gap-2">
              <h4 className="font-black text-4xl text-slate-900">14</h4>
              <span className="font-bold text-slate-500">Days</span>
            </div>
            <p className="text-slate-500 font-medium text-sm mt-1">1 more day for a streak bonus.</p>
          </div>
        </div>
      </div>

    </div>
  );
}