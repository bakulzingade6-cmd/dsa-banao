"use client";

import { CheckCircle2, Circle, Play, BookOpen, Terminal, Rocket, List, Link as LinkIcon, Network, GitMerge } from "lucide-react";

export default function HomePage() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* Welcome Section */}
      <div>
        <h1 className="text-3xl font-black text-slate-900 tracking-tight flex items-center gap-2">
          Welcome back, Alex! <span className="text-4xl">👋</span>
        </h1>
        <p className="text-slate-500 font-medium mt-1">
          {"You're on a 5-day coding streak. Keep the momentum going!"}
        </p>
      </div>

      {/* Top Grid: Current Module & Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Main Current Module Card (Takes 2 columns) */}
        <div className="lg:col-span-2 bg-white rounded-[32px] p-8 shadow-sm border border-slate-100 relative overflow-hidden flex flex-col justify-between min-h-[300px]">
          
          {/* Abstract Graphic on the right */}
          <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/4 opacity-20 pointer-events-none">
            <Network className="w-96 h-96 text-slate-400" strokeWidth={1} />
          </div>

          <div className="relative z-10">
            <div className="bg-[#9DCEFF] text-[#005A82] text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest inline-block mb-4">
              Current Module
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight leading-tight max-w-lg">
              Neural Networks: Backpropagation Fundamentals
            </h2>
            <p className="text-slate-500 font-medium mt-3 max-w-md">
              Master the calculus behind training multi-layer perceptrons with visual interactive playgrounds.
            </p>
          </div>

          <div className="relative z-10 mt-8">
            <div className="flex items-center gap-4 mb-3">
              <div className="flex-1 h-2.5 bg-slate-100 rounded-full overflow-hidden">
                <div className="w-[65%] h-full bg-[#6EED48] rounded-full"></div>
              </div>
              <span className="font-black text-slate-900">65%</span>
            </div>
            
            <div className="flex items-center gap-4">
              <button className="bg-[#2E6B01] hover:bg-[#245201] text-white px-6 py-3.5 rounded-2xl font-bold transition-colors shadow-lg shadow-[#2E6B01]/20 flex items-center gap-2">
                Resume Learning <Play className="w-4 h-4 fill-white" />
              </button>
              <button className="bg-slate-100 hover:bg-slate-200 text-slate-800 px-6 py-3.5 rounded-2xl font-bold transition-colors flex items-center gap-2">
                <BookOpen className="w-4 h-4" /> Curriculum
              </button>
            </div>
          </div>
        </div>

        {/* Right Side: Quests & Quick Actions (Takes 1 column) */}
        <div className="flex flex-col gap-6">
          
          {/* Daily Quests Card */}
          <div className="bg-white rounded-[32px] p-6 shadow-sm border border-slate-100 flex-1">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-lg text-slate-900">Daily Quests</h3>
              <span className="text-xs font-black text-[#2E6B01]">2/3 Done</span>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center gap-3 bg-slate-50 p-3 rounded-2xl">
                <CheckCircle2 className="w-6 h-6 text-[#55C602] fill-[#55C602]/20" />
                <span className="font-bold text-slate-800 text-sm strike line-through decoration-slate-400">Solve 1 Array Challenge</span>
              </div>
              <div className="flex items-center gap-3 bg-slate-50 p-3 rounded-2xl">
                <CheckCircle2 className="w-6 h-6 text-[#55C602] fill-[#55C602]/20" />
                <span className="font-bold text-slate-800 text-sm strike line-through decoration-slate-400">Watch Transformer Video</span>
              </div>
              <div className="flex items-center gap-3 bg-white border border-slate-100 p-3 rounded-2xl">
                <Circle className="w-6 h-6 text-slate-300" />
                <span className="font-bold text-slate-600 text-sm">{"Debug a Friend's Script"}</span>
              </div>
            </div>
          </div>

          {/* Quick Action Buttons */}
          <div className="flex gap-4">
            <button className="flex-1 bg-gradient-to-br from-[#9DCEFF] to-[#3B82F6] p-6 rounded-[28px] shadow-sm hover:shadow-md transition-all flex flex-col items-center justify-center gap-2 group">
               <Terminal className="w-8 h-8 text-[#005A82] group-hover:scale-110 transition-transform" />
               <span className="font-black text-[#005A82] text-sm">Code Gen</span>
            </button>
            <button className="flex-1 bg-gradient-to-br from-[#FFBD2E] to-[#F59E0B] p-6 rounded-[28px] shadow-sm hover:shadow-md transition-all flex flex-col items-center justify-center gap-2 group">
               <Rocket className="w-8 h-8 text-orange-950 group-hover:scale-110 transition-transform" />
               <span className="font-black text-orange-950 text-sm">Challenge</span>
            </button>
          </div>

        </div>
      </div>

      {/* Learning Paths Section */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <h3 className="text-2xl font-black text-slate-900">Learning Paths</h3>
            <p className="text-slate-500 font-medium">Choose your specialisation and master the fundamentals.</p>
          </div>
          
          <div className="flex items-center gap-2 bg-slate-200/50 p-1.5 rounded-full">
            <button className="bg-white px-5 py-2 rounded-full font-bold text-sm text-slate-900 shadow-sm">All</button>
            <button className="px-5 py-2 rounded-full font-bold text-sm text-slate-500 hover:text-slate-900">Beginner</button>
            <button className="px-5 py-2 rounded-full font-bold text-sm text-slate-500 hover:text-slate-900">Advanced</button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Path 1 */}
          <div className="bg-white p-6 rounded-[32px] border border-slate-100 shadow-sm hover:shadow-md transition-shadow flex flex-col">
            <div className="flex justify-between items-start mb-12">
              <div className="w-12 h-12 rounded-full bg-[#6EED48] flex items-center justify-center shadow-sm">
                <List className="w-6 h-6 text-[#2E6B01]" />
              </div>
              {/* Circular Progress Placeholder */}
              <div className="w-12 h-12 rounded-full border-[3px] border-[#55C602] border-t-slate-100 flex items-center justify-center text-xs font-black text-slate-800">
                80%
              </div>
            </div>
            <div className="flex gap-2 mb-3">
              <span className="bg-slate-100 text-slate-600 text-[10px] font-black px-2 py-1 rounded-md uppercase tracking-wider">Basic</span>
              <span className="text-slate-400 text-xs font-bold flex items-center gap-1"><BookOpen className="w-3 h-3" /> 126</span>
            </div>
            <h4 className="font-black text-lg text-slate-900 mb-6">Arrays & Hashing</h4>
            <div className="flex justify-between items-center mt-auto">
              <span className="text-slate-400 text-xs font-bold">+500 XP</span>
              <button className="font-black text-[#2E6B01] hover:text-[#55C602] text-sm flex items-center gap-1">GO &rarr;</button>
            </div>
          </div>

          {/* Path 2 */}
          <div className="bg-white p-6 rounded-[32px] border border-slate-100 shadow-sm hover:shadow-md transition-shadow flex flex-col">
            <div className="flex justify-between items-start mb-12">
              <div className="w-12 h-12 rounded-full bg-[#9DCEFF] flex items-center justify-center shadow-sm">
                <LinkIcon className="w-6 h-6 text-[#005A82]" />
              </div>
              <div className="w-12 h-12 rounded-full border-[3px] border-[#3B82F6] border-t-slate-100 flex items-center justify-center text-xs font-black text-slate-800">
                30%
              </div>
            </div>
            <div className="flex gap-2 mb-3">
              <span className="bg-slate-100 text-slate-600 text-[10px] font-black px-2 py-1 rounded-md uppercase tracking-wider">Easy</span>
              <span className="text-slate-400 text-xs font-bold flex items-center gap-1"><BookOpen className="w-3 h-3" /> 86</span>
            </div>
            <h4 className="font-black text-lg text-slate-900 mb-6">Linked Lists</h4>
            <div className="flex justify-between items-center mt-auto">
              <span className="text-slate-400 text-xs font-bold">+350 XP</span>
              <button className="font-black text-[#2E6B01] hover:text-[#55C602] text-sm flex items-center gap-1">GO &rarr;</button>
            </div>
          </div>

          {/* Path 3 */}
          <div className="bg-white p-6 rounded-[32px] border border-slate-100 shadow-sm hover:shadow-md transition-shadow flex flex-col">
            <div className="flex justify-between items-start mb-12">
              <div className="w-12 h-12 rounded-full bg-[#FFBD2E] flex items-center justify-center shadow-sm">
                <Network className="w-6 h-6 text-orange-950" />
              </div>
              <div className="w-12 h-12 rounded-full border-[3px] border-[#F59E0B] border-t-slate-100 flex items-center justify-center text-xs font-black text-slate-800">
                65%
              </div>
            </div>
            <div className="flex gap-2 mb-3">
              <span className="bg-orange-100 text-orange-700 text-[10px] font-black px-2 py-1 rounded-md uppercase tracking-wider">Pro</span>
              <span className="text-slate-400 text-xs font-bold flex items-center gap-1"><BookOpen className="w-3 h-3" /> 246</span>
            </div>
            <h4 className="font-black text-lg text-slate-900 mb-6">Neural Networks</h4>
            <div className="flex justify-between items-center mt-auto">
              <span className="text-slate-400 text-xs font-bold">+1.2k XP</span>
              <button className="font-black text-[#2E6B01] hover:text-[#55C602] text-sm flex items-center gap-1">GO &rarr;</button>
            </div>
          </div>

          {/* Path 4 */}
          <div className="bg-white p-6 rounded-[32px] border border-slate-100 shadow-sm hover:shadow-md transition-shadow flex flex-col">
            <div className="flex justify-between items-start mb-12">
              <div className="w-12 h-12 rounded-full bg-slate-200 flex items-center justify-center shadow-sm">
                <GitMerge className="w-6 h-6 text-slate-600" />
              </div>
              <div className="w-12 h-12 rounded-full border-[3px] border-slate-200 flex items-center justify-center text-xs font-black text-slate-800">
                0%
              </div>
            </div>
            <div className="flex gap-2 mb-3">
              <span className="bg-slate-100 text-slate-600 text-[10px] font-black px-2 py-1 rounded-md uppercase tracking-wider">Medium</span>
              <span className="text-slate-400 text-xs font-bold flex items-center gap-1"><BookOpen className="w-3 h-3" /> 156</span>
            </div>
            <h4 className="font-black text-lg text-slate-900 mb-6">Binary Trees</h4>
            <div className="flex justify-between items-center mt-auto">
              <span className="text-slate-400 text-xs font-bold">+600 XP</span>
              <button className="font-black text-[#2E6B01] hover:text-[#55C602] text-sm flex items-center gap-1">GO &rarr;</button>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}