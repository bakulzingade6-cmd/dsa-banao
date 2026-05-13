"use client";

import { LayoutGrid, Link2, Network, Share2, SlidersHorizontal, Lock, Zap, Clock, Trophy, MoreHorizontal, Star } from "lucide-react";

// Mock Data for the Course Cards
const COURSES = [
  { 
    id: "arrays", title: "Arrays & Hashing", level: "BEGINNER", levelColor: "text-[#2E6B01]", levelBg: "bg-green-50", 
    time: "4h total", xp: 450, progress: 70, locked: false, 
    icon: LayoutGrid, iconColor: "text-blue-500", iconBg: "bg-blue-100" 
  },
  { 
    id: "linked", title: "Linked Lists", level: "BEGINNER", levelColor: "text-[#2E6B01]", levelBg: "bg-green-50", 
    time: "6h total", xp: 600, progress: 20, locked: false, 
    icon: Link2, iconColor: "text-[#2E6B01]", iconBg: "bg-green-400" 
  },
  { 
    id: "trees", title: "Binary Trees", level: "ADVANCED", levelColor: "text-orange-600", levelBg: "bg-orange-50", 
    time: "12h total", xp: 1200, progress: 0, locked: true, 
    icon: Network, iconColor: "text-orange-950", iconBg: "bg-orange-500" 
  },
  { 
    id: "graphs", title: "Graphs", level: "ADVANCED", levelColor: "text-orange-600", levelBg: "bg-orange-50", 
    time: "15h total", xp: 1800, progress: 0, locked: true, 
    icon: Share2, iconColor: "text-red-950", iconBg: "bg-red-200" 
  }
];

// Helper component for the SVG Progress Ring
const ProgressRing = ({ progress }: { progress: number }) => {
  const radius = 20;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (progress / 100) * circumference;

  return (
    <div className="relative flex items-center justify-center">
      <svg className="w-12 h-12 transform -rotate-90">
        <circle cx="24" cy="24" r="20" stroke="currentColor" strokeWidth="3" fill="transparent" className="text-slate-100" />
        <circle 
          cx="24" cy="24" r="20" stroke="currentColor" strokeWidth="3" fill="transparent" 
          strokeDasharray={circumference} strokeDashoffset={offset} strokeLinecap="round" 
          className="text-[#2E6B01] transition-all duration-1000 ease-out" 
        />
      </svg>
      <span className="absolute text-[11px] font-black text-slate-800">{progress}%</span>
    </div>
  );
};

export default function DSAPage() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* Top Header & Filters */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight leading-tight">
            Data Structures <br /> & <span className="text-[#2E6B01] italic">Algorithms</span>
          </h1>
          <p className="text-slate-500 font-medium mt-2 max-w-md">
            Master the building blocks of efficient software through playful challenges.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button className="bg-[#111827] text-white px-6 py-2.5 rounded-full font-bold text-sm shadow-sm transition-transform active:scale-95">All</button>
          <button className="bg-white text-slate-600 hover:text-slate-900 px-6 py-2.5 rounded-full font-bold text-sm shadow-sm border border-slate-200 transition-all hover:border-slate-300 active:scale-95">Beginner</button>
          <button className="bg-white text-slate-600 hover:text-slate-900 px-6 py-2.5 rounded-full font-bold text-sm shadow-sm border border-slate-200 transition-all hover:border-slate-300 active:scale-95">Advanced</button>
          <button className="bg-white text-slate-600 hover:text-slate-900 px-4 py-2.5 rounded-full font-bold text-sm shadow-sm border border-slate-200 flex items-center gap-2 transition-all hover:border-slate-300 active:scale-95">
            <SlidersHorizontal className="w-4 h-4" /> Filter
          </button>
        </div>
      </div>

      {/* Top Grid: Course Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
        {COURSES.map((course) => (
          <div key={course.id} className="bg-white p-6 rounded-[32px] border border-slate-100 shadow-sm hover:shadow-md transition-shadow flex flex-col min-h-[220px]">
            
            {/* Top Icon Row */}
            <div className="flex justify-between items-start mb-6">
              <div className={`w-14 h-14 rounded-full flex items-center justify-center shadow-sm ${course.iconBg}`}>
                <course.icon className={`w-7 h-7 ${course.iconColor}`} />
              </div>
            </div>

            {/* Title & Badges */}
            <h3 className="font-bold text-xl text-slate-900 mb-2">{course.title}</h3>
            <div className="flex items-center gap-2 mb-8">
              <span className={`${course.levelBg} ${course.levelColor} text-[10px] font-black px-2.5 py-1 rounded-md uppercase tracking-widest`}>
                {course.level}
              </span>
              <span className="text-slate-400 text-xs font-bold">• {course.time}</span>
            </div>

            {/* Bottom Row: Rewards & Progress */}
            <div className="mt-auto flex items-center justify-between">
              <div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Reward</p>
                <div className="flex items-center gap-1.5">
                  {/* Small Coin Icon */}
                  <div className="w-4 h-4 rounded-full bg-orange-100 border border-orange-500 flex items-center justify-center">
                    <Star className="w-2.5 h-2.5 text-orange-500 fill-orange-500" />
                  </div>
                  <span className="font-bold text-slate-700 text-sm">{course.xp} XP</span>
                </div>
              </div>
              
              {/* Conditional Progress Indicator */}
              {course.locked ? (
                <div className="w-12 h-12 rounded-full border-2 border-slate-100 flex items-center justify-center">
                   <Lock className="w-5 h-5 text-slate-400" />
                </div>
              ) : (
                <ProgressRing progress={course.progress} />
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Grid: Event, Stats, Leaderboard */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* Left Span: Limited Time Event (Takes 2 cols) */}
        <div className="lg:col-span-2 bg-[#2E6B01] rounded-[32px] p-8 md:p-10 relative overflow-hidden flex flex-col justify-center shadow-lg shadow-[#2E6B01]/20">
          <Trophy className="absolute -bottom-8 -right-8 w-64 h-64 text-[#55C602] opacity-20 pointer-events-none -rotate-12" />
          
          <div className="relative z-10">
            <span className="bg-white/20 text-white text-xs font-bold px-3 py-1.5 rounded-full inline-block mb-4 border border-white/10">
              Limited Time Event
            </span>
            <h2 className="text-3xl font-black text-white tracking-tight mb-3">
              Graph Theory Marathon
            </h2>
            <p className="text-green-100 font-medium max-w-md mb-8">
              Complete 5 graph challenges today to earn a Legendary Navigator Badge.
            </p>
            <button className="bg-white hover:bg-slate-50 text-[#2E6B01] px-8 py-3.5 rounded-full font-bold transition-colors shadow-sm active:scale-95">
              Join Event
            </button>
          </div>
        </div>

        {/* Middle Span: Progress Stats */}
        <div className="bg-slate-50 border border-slate-200/60 rounded-[32px] p-8 shadow-sm flex flex-col">
          <h3 className="text-xs font-black text-slate-500 tracking-widest uppercase mb-6">Progress Stats</h3>
          
          <div className="space-y-6 flex-1 flex flex-col justify-center">
            {/* Stat 1 */}
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-white border border-slate-100 shadow-sm flex items-center justify-center font-black text-[#2E6B01] text-lg">
                1
              </div>
              <div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Daily Streak</p>
                <p className="font-bold text-slate-900">14 Days</p>
              </div>
            </div>
            
            {/* Stat 2 */}
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-white border border-slate-100 shadow-sm flex items-center justify-center">
                <Zap className="w-5 h-5 text-orange-500 fill-orange-500" />
              </div>
              <div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Energy</p>
                <p className="font-bold text-slate-900">100%</p>
              </div>
            </div>
            
            {/* Stat 3 */}
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-white border border-slate-100 shadow-sm flex items-center justify-center">
                <Clock className="w-5 h-5 text-[#005A82]" />
              </div>
              <div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Time Learnt</p>
                <p className="font-bold text-slate-900">42.5 hrs</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Span: Top Learners */}
        <div className="bg-white rounded-[32px] p-8 border border-slate-100 shadow-sm flex flex-col relative">
          <div className="flex justify-between items-start mb-6">
            <h3 className="font-bold text-lg text-slate-900">Top Learners</h3>
            <button className="text-slate-400 hover:text-slate-600 transition-colors">
              <MoreHorizontal className="w-5 h-5" />
            </button>
          </div>
          
          <div className="space-y-5 mb-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="User" className="w-10 h-10 rounded-full bg-slate-100 border border-slate-200" />
                <span className="font-bold text-sm text-slate-700">@codewizard</span>
              </div>
              <div className="text-right">
                <p className="text-[#2E6B01] font-black text-sm">12.4k</p>
                <p className="text-[10px] font-bold text-slate-400 uppercase">XP</p>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Annie" alt="User" className="w-10 h-10 rounded-full bg-slate-100 border border-slate-200" />
                <span className="font-bold text-sm text-slate-700">@algo_queen</span>
              </div>
              <div className="text-right">
                <p className="text-[#2E6B01] font-black text-sm">11.1k</p>
                <p className="text-[10px] font-bold text-slate-400 uppercase">XP</p>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Max" alt="User" className="w-10 h-10 rounded-full bg-slate-100 border border-slate-200" />
                <span className="font-bold text-sm text-slate-700">@bit_master</span>
              </div>
              <div className="text-right">
                <p className="text-[#2E6B01] font-black text-sm">9.8k</p>
                <p className="text-[10px] font-bold text-slate-400 uppercase">XP</p>
              </div>
            </div>
          </div>

          <button className="mt-auto w-full bg-[#2E6B01] hover:bg-[#245201] text-white py-3.5 rounded-2xl font-bold text-sm transition-colors shadow-lg shadow-[#2E6B01]/20 active:scale-95">
            View Global Leaderboard
          </button>
        </div>

      </div>

    </div>
  );
}