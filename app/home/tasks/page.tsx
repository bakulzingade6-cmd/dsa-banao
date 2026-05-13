"use client";

import { Clock, Medal, Star, LayoutGrid, Network, BrainCircuit, TerminalSquare, Search, Gift } from "lucide-react";

// Mock Data for Missions
const MISSIONS = [
  {
    id: 1,
    category: "DSA", categoryColor: "text-blue-600 bg-blue-50",
    difficulty: "MEDIUM", difficultyColor: "text-[#2E6B01]",
    title: "Array Mastery",
    desc: "Optimize search algorithms in sorted multidimensional...",
    icon: LayoutGrid, iconColor: "text-[#2E6B01]", iconBg: "bg-green-100",
    timeLimit: "20m limit", xp: "+50 XP",
    progress: 0, buttonText: "Start Mission", buttonStyle: "bg-[#2E6B01] hover:bg-[#245201] text-white"
  },
  {
    id: 2,
    category: "DSA", categoryColor: "text-blue-600 bg-blue-50",
    difficulty: "HARD", difficultyColor: "text-red-500",
    title: "DFS Explorer",
    desc: "Navigate complex graph structures using depth-first...",
    icon: Network, iconColor: "text-[#2E6B01]", iconBg: "bg-green-100",
    timeLimit: "35m limit", xp: "+120 XP",
    progress: 65, buttonText: "Continue", buttonStyle: "bg-[#005A82] hover:bg-[#004261] text-white"
  },
  {
    id: 3,
    category: "AI / ML", categoryColor: "text-orange-600 bg-orange-50",
    difficulty: "EASY", difficultyColor: "text-[#2E6B01]",
    title: "Neural Net Basics",
    desc: "Visualize weight adjustments in a simple perceptron model.",
    icon: BrainCircuit, iconColor: "text-orange-900", iconBg: "bg-orange-100",
    timeLimit: "15m limit", xp: "+40 XP",
    progress: 0, buttonText: "Start Mission", buttonStyle: "bg-[#2E6B01] hover:bg-[#245201] text-white"
  },
  {
    id: 4,
    category: "CHALLENGE", categoryColor: "text-red-600 bg-red-50",
    difficulty: "HARD", difficultyColor: "text-red-500",
    title: "Code Golf",
    desc: "Solve 'Valid Palindrome' in under 50 characters of code.",
    icon: TerminalSquare, iconColor: "text-red-600", iconBg: "bg-red-50",
    timeLimit: "10m limit", xp: "+200 XP",
    progress: 0, buttonText: "Enter Arena", buttonStyle: "bg-[#2E6B01] hover:bg-[#245201] text-white"
  },
  {
    id: 5,
    category: "DSA", categoryColor: "text-blue-600 bg-blue-50",
    difficulty: "EASY", difficultyColor: "text-[#2E6B01]",
    title: "Big-O Detective",
    desc: "Identify the asymptotic complexity of legacy code...",
    icon: Search, iconColor: "text-blue-600", iconBg: "bg-blue-50",
    timeLimit: "25m limit", xp: "+60 XP",
    progress: 100, buttonText: "Completed", buttonStyle: "bg-slate-100 text-slate-400 cursor-not-allowed"
  }
];

export default function TasksPage() {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-12">
      
      {/* Daily Missions Hero Banner */}
      <div className="bg-slate-50 border border-slate-100 rounded-[32px] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-8 relative overflow-hidden shadow-sm">
        {/* Soft green glow on the right */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#55C602]/20 blur-3xl rounded-full translate-x-1/3 -translate-y-1/3 pointer-events-none"></div>

        <div className="relative z-10 w-full max-w-xl">
          <h1 className="text-3xl font-black text-slate-900 tracking-tight mb-2">
            Daily Missions
          </h1>
          <div className="flex items-center gap-2 text-slate-500 font-bold text-sm mb-6">
            <Clock className="w-4 h-4" />
            Ends in <span className="text-red-500 font-black">04:12:35</span>
          </div>

          <div>
            <div className="flex items-center justify-between text-xs font-black mb-2">
              <span className="text-[#2E6B01] uppercase tracking-widest">Daily Progress</span>
              <span className="text-[#2E6B01]">450 / 600 XP</span>
            </div>
            <div className="w-full h-3.5 bg-green-100/50 rounded-full overflow-hidden border border-green-100">
              <div className="w-[75%] h-full bg-[#6EED48] rounded-full relative overflow-hidden">
                 {/* Shiny glare effect on progress bar */}
                 <div className="absolute top-0 left-0 w-full h-1/2 bg-white/20"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Right side Stats Badges */}
        <div className="relative z-10 flex items-center gap-4">
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 flex flex-col items-center justify-center min-w-[90px]">
            <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center mb-2">
              <Medal className="w-4 h-4 text-orange-500" />
            </div>
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Streak</span>
            <span className="font-black text-slate-900 text-lg">12</span>
          </div>
          
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 flex flex-col items-center justify-center min-w-[90px]">
            <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center mb-2">
              <Star className="w-4 h-4 text-[#55C602]" />
            </div>
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Rank</span>
            <span className="font-black text-slate-900 text-lg">#42</span>
          </div>
        </div>
      </div>

      {/* Grid of Missions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        
        {/* Standard Mission Cards */}
        {MISSIONS.map((mission) => (
          <div key={mission.id} className="bg-white rounded-[32px] p-6 shadow-sm border border-slate-100 flex flex-col">
            
            {/* Top Row: Tags */}
            <div className="flex items-center justify-between mb-6">
              <span className={`text-[10px] font-black px-2.5 py-1 rounded-md uppercase tracking-widest ${mission.categoryColor}`}>
                {mission.category}
              </span>
              <span className={`text-[10px] font-black uppercase tracking-widest ${mission.difficultyColor}`}>
                {mission.difficulty}
              </span>
            </div>

            {/* Middle: Icon, Title, Desc */}
            <div className="flex gap-4 mb-6">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${mission.iconBg}`}>
                <mission.icon className={`w-6 h-6 ${mission.iconColor}`} />
              </div>
              <div>
                <h3 className="font-black text-lg text-slate-900 mb-1 leading-tight">{mission.title}</h3>
                <p className="text-xs font-medium text-slate-500 line-clamp-2">{mission.desc}</p>
              </div>
            </div>

            {/* Bottom Section: Stats & Button */}
            <div className="mt-auto">
              <div className="flex items-center justify-between text-xs font-bold text-slate-500 mb-3">
                <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> {mission.timeLimit}</span>
                <span className="text-[#2E6B01]">{mission.xp}</span>
              </div>
              
              <div className="flex items-center justify-between text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5">
                <span>Progress</span>
                <span>{mission.progress}%</span>
              </div>
              <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden mb-6">
                <div className={`h-full rounded-full ${mission.progress === 100 ? 'bg-slate-300' : 'bg-[#2E6B01]'}`} style={{ width: `${mission.progress}%` }}></div>
              </div>

              <button className={`w-full py-3.5 rounded-2xl font-bold text-sm transition-colors ${mission.buttonStyle}`}>
                {mission.buttonText}
              </button>
            </div>
          </div>
        ))}

        {/* Special Card: Weekly Boss Chest */}
        <div className="bg-[#2E6B01] rounded-[32px] p-6 shadow-lg shadow-[#2E6B01]/20 flex flex-col text-white relative overflow-hidden">
           {/* Faint background decoration */}
           <Gift className="absolute -bottom-6 -right-6 w-40 h-40 text-[#55C602] opacity-20 pointer-events-none -rotate-12" />

           <div className="relative z-10">
             <span className="bg-white/20 text-white text-[10px] font-black px-2.5 py-1 rounded-md uppercase tracking-widest inline-block mb-4">
                Milestone
             </span>
             <h3 className="font-black text-xl mb-2">Weekly Boss Chest</h3>
             <p className="text-green-100 text-sm font-medium mb-8">
               Complete 3 more missions to unlock a Legendary Loot Box and +500 XP bonus.
             </p>
           </div>

           <div className="mt-auto relative z-10">
             <div className="flex items-center justify-between text-[11px] font-black uppercase tracking-widest mb-2 text-green-100">
                <span>Missions: 7/10</span>
                <span>70%</span>
             </div>
             <div className="w-full h-2.5 bg-black/20 rounded-full overflow-hidden">
                <div className="w-[70%] h-full bg-[#6EED48] rounded-full relative">
                  <div className="absolute top-0 left-0 w-full h-1/2 bg-white/20"></div>
                </div>
             </div>
           </div>
        </div>

      </div>
    </div>
  );
}