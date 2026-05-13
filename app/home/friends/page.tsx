"use client";

import { Search, Copy, Swords, MessageSquare, Zap, Heart, Trophy, Clock, X } from "lucide-react";

export default function FriendsPage() {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 pb-12">
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pt-6">
        
        {/* LEFT COLUMN: Squad & Challenges (Takes up 4 cols) */}
        <div className="lg:col-span-4 space-y-10">
          
          {/* Expand Your Squad */}
          <section>
            <h3 className="font-bold text-xl text-slate-900 mb-4">Expand Your Squad</h3>
            <div className="bg-white rounded-[32px] p-6 shadow-sm border border-slate-100 flex flex-col gap-4">
              
              {/* Search Bar */}
              <div className="relative w-full">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input 
                  type="text" 
                  placeholder="Username or Code" 
                  className="w-full bg-slate-100 border-none pl-12 pr-4 py-3.5 rounded-xl text-slate-800 placeholder:text-slate-500 font-bold focus:ring-2 focus:ring-[#55C602]/50 outline-none transition-all"
                />
              </div>

              {/* Referral Code Box */}
              <div className="bg-[#f0fdf4] border-2 border-dashed border-[#6EED48] rounded-xl p-5 text-center flex flex-col items-center justify-center">
                <span className="text-[10px] font-black text-[#2E6B01] uppercase tracking-widest mb-1">
                  Your Referral Code
                </span>
                <h4 className="text-2xl font-black text-[#2E6B01] tracking-widest mb-3">
                  QUEST-893X
                </h4>
                <button className="flex items-center gap-2 text-[#2E6B01] hover:text-[#55C602] text-sm font-bold transition-colors">
                  <Copy className="w-4 h-4" /> Copy Link
                </button>
              </div>

            </div>
          </section>

          {/* Challenges */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-xl text-slate-900">Challenges</h3>
              <span className="bg-[#D93025] text-white text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-widest">
                3 New
              </span>
            </div>

            <div className="space-y-4">
              {/* Incoming Challenge Card */}
              <div className="bg-white rounded-[24px] p-5 shadow-sm border border-slate-100 relative overflow-hidden flex flex-col gap-4">
                {/* Left Accent Line */}
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#D97706]"></div>
                
                <div className="flex items-start gap-4">
                  <div className="relative w-12 h-12 flex-shrink-0">
                    <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah" className="w-full h-full rounded-full bg-slate-100 border border-slate-200" alt="Sarah" />
                    <div className="absolute -bottom-1 -right-1 bg-white rounded-full p-0.5 shadow-sm border border-slate-100">
                      <Swords className="w-4 h-4 text-[#D97706]" />
                    </div>
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-[15px] leading-tight">
                      Sarah_Dev <span className="font-medium text-slate-500">challenged you</span>
                    </h4>
                    <p className="text-xs font-medium text-slate-400 mt-0.5">Topic: Dynamic Programming</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <button className="flex-1 bg-[#2E6B01] hover:bg-[#245201] text-white py-2 rounded-full font-bold text-sm transition-colors shadow-md shadow-[#2E6B01]/20">
                    Accept
                  </button>
                  <button className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-600 py-2 rounded-full font-bold text-sm transition-colors">
                    Decline
                  </button>
                </div>
              </div>

              {/* Sent Challenge Card */}
              <div className="bg-white/60 rounded-[24px] p-5 border border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center flex-shrink-0">
                    <Clock className="w-4 h-4 text-slate-400" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-700 text-sm">Sent to AlexCoder</h4>
                    <p className="text-[11px] font-medium text-slate-400">Binary Search Duel • 2h ago</p>
                  </div>
                </div>
                <button className="text-[10px] font-black text-[#D93025] uppercase tracking-widest hover:underline">
                  Cancel
                </button>
              </div>

            </div>
          </section>

        </div>


        {/* RIGHT COLUMN: Active Squad & Feed (Takes up 8 cols) */}
        <div className="lg:col-span-8 space-y-12">
          
          {/* Active Squad */}
          <section>
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-2xl text-slate-900">Active Squad</h3>
              <div className="flex bg-slate-100/80 p-1 rounded-full border border-slate-200/50">
                <button className="bg-white px-5 py-1.5 rounded-full font-bold text-sm text-slate-700 shadow-sm">
                  Online (4)
                </button>
                <button className="px-5 py-1.5 rounded-full font-bold text-sm text-slate-500 hover:text-slate-700 transition-colors">
                  All (24)
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              {/* Member 1 */}
              <div className="bg-white p-4 rounded-3xl border border-slate-100 shadow-sm flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=AlexC" className="w-12 h-12 rounded-full bg-slate-100" alt="Alex" />
                    <div className="absolute top-0 right-0 w-3.5 h-3.5 bg-[#55C602] border-2 border-white rounded-full"></div>
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-base leading-tight">Alex Chen</h4>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-[10px] font-black text-slate-500 uppercase">LVL 42</span>
                      <div className="w-12 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div className="w-[80%] h-full bg-[#55C602] rounded-full"></div>
                      </div>
                    </div>
                  </div>
                </div>
                <button className="w-10 h-10 rounded-full bg-[#f0fdf4] hover:bg-green-100 flex items-center justify-center text-[#2E6B01] transition-colors">
                  <Swords className="w-5 h-5" />
                </button>
              </div>

              {/* Member 2 */}
              <div className="bg-white p-4 rounded-3xl border border-slate-100 shadow-sm flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Maya" className="w-12 h-12 rounded-full bg-slate-100" alt="Maya" />
                    <div className="absolute top-0 right-0 w-3.5 h-3.5 bg-[#55C602] border-2 border-white rounded-full"></div>
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-base leading-tight">Maya R.</h4>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-[10px] font-black text-slate-500 uppercase">LVL 38</span>
                      <div className="w-12 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div className="w-[40%] h-full bg-[#55C602] rounded-full"></div>
                      </div>
                    </div>
                  </div>
                </div>
                <button className="w-10 h-10 rounded-full bg-[#f0fdf4] hover:bg-green-100 flex items-center justify-center text-[#2E6B01] transition-colors">
                  <Swords className="w-5 h-5" />
                </button>
              </div>

              {/* Member 3 (Offline) */}
              <div className="bg-white/60 p-4 rounded-3xl border border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="relative opacity-60">
                    <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=David" className="w-12 h-12 rounded-full bg-slate-100 grayscale" alt="David" />
                    <div className="absolute top-0 right-0 w-3.5 h-3.5 bg-slate-300 border-2 border-white rounded-full"></div>
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-600 text-base leading-tight">David K.</h4>
                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mt-1">Last online 2h ago</p>
                  </div>
                </div>
                <button className="w-10 h-10 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-400 hover:text-slate-600 transition-colors">
                  <MessageSquare className="w-4 h-4" />
                </button>
              </div>

              {/* Member 4 */}
              <div className="bg-white p-4 rounded-3xl border border-slate-100 shadow-sm flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Williams" className="w-12 h-12 rounded-full bg-slate-100" alt="Williams" />
                    <div className="absolute top-0 right-0 w-3.5 h-3.5 bg-[#55C602] border-2 border-white rounded-full"></div>
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-base leading-tight">S. Williams</h4>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-[10px] font-black text-slate-500 uppercase">LVL 55</span>
                      <div className="w-12 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div className="w-[90%] h-full bg-[#55C602] rounded-full"></div>
                      </div>
                    </div>
                  </div>
                </div>
                <button className="w-10 h-10 rounded-full bg-[#f0fdf4] hover:bg-green-100 flex items-center justify-center text-[#2E6B01] transition-colors">
                  <Swords className="w-5 h-5" />
                </button>
              </div>

            </div>
          </section>

          {/* Pulse Feed */}
          <section>
            <h3 className="font-bold text-2xl text-slate-900 mb-8">Pulse Feed</h3>
            
            <div className="relative pl-6 sm:pl-8 before:absolute before:inset-y-0 before:left-[35px] sm:before:left-[43px] before:w-[2px] before:bg-slate-200 space-y-12 pb-8">
              
              {/* Feed Item 1 */}
              <div className="relative">
                <div className="absolute top-0 -left-10 sm:-left-12 w-10 h-10 bg-slate-100 rounded-full border-4 border-[#F8F9FA] shadow-sm overflow-hidden z-10">
                  <img src="https://api.dicebear.com/7.x/bottts/svg?seed=Avatar1" className="w-full h-full object-cover bg-[#005A82]" />
                </div>
                <div className="bg-white p-5 rounded-[24px] border border-slate-100 shadow-sm ml-4 sm:ml-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <p className="text-[15px] text-slate-700 leading-snug font-medium">
                      <span className="font-bold text-slate-900">Alex Chen</span> conquered the <span className="font-bold text-[#D97706]">Recursive Maze</span>
                    </p>
                    <div className="flex items-center gap-4 mt-3">
                      <span className="flex items-center gap-1 text-[11px] font-black text-[#2E6B01]">
                        <Zap className="w-3.5 h-3.5 fill-[#2E6B01]" /> +450 XP
                      </span>
                      <span className="flex items-center gap-1 text-[11px] font-bold text-slate-500 hover:text-red-500 transition-colors cursor-pointer">
                        <Heart className="w-3.5 h-3.5" /> High Five
                      </span>
                    </div>
                  </div>
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest whitespace-nowrap self-start sm:self-center">
                    15M AGO
                  </span>
                </div>
              </div>

              {/* Feed Item 2 */}
              <div className="relative">
                <div className="absolute top-0 -left-10 sm:-left-12 w-10 h-10 bg-slate-100 rounded-full border-4 border-[#F8F9FA] shadow-sm overflow-hidden z-10">
                  <img src="https://api.dicebear.com/7.x/bottts/svg?seed=Avatar2" className="w-full h-full object-cover bg-[#005A82]" />
                </div>
                <div className="bg-white p-5 rounded-[24px] border border-slate-100 shadow-sm ml-4 sm:ml-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <p className="text-[15px] text-slate-700 leading-snug font-medium">
                      <span className="font-bold text-slate-900">Maya R.</span> reached a new milestone
                    </p>
                    <div className="mt-3 inline-flex items-center gap-1.5 bg-orange-100 border border-orange-200 text-orange-700 px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest">
                      <Trophy className="w-3.5 h-3.5" /> GRAPH MASTER TIER II
                    </div>
                  </div>
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest whitespace-nowrap self-start sm:self-center">
                    1H AGO
                  </span>
                </div>
              </div>

              {/* Feed Item 3 */}
              <div className="relative">
                <div className="absolute top-0 -left-10 sm:-left-12 w-10 h-10 bg-slate-100 rounded-full border-4 border-[#F8F9FA] shadow-sm overflow-hidden z-10">
                  <img src="https://api.dicebear.com/7.x/bottts/svg?seed=Avatar3" className="w-full h-full object-cover bg-[#005A82]" />
                </div>
                <div className="bg-white p-5 rounded-[24px] border border-slate-100 shadow-sm ml-4 sm:ml-6 flex items-center justify-between gap-4">
                  <p className="text-[15px] text-slate-700 leading-snug font-medium">
                    <span className="font-bold text-slate-900">S. Williams</span> is now learning <span className="font-bold text-[#2E6B01]">Quantum Search</span>
                  </p>
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest whitespace-nowrap">
                    4H AGO
                  </span>
                </div>
              </div>

            </div>
          </section>

        </div>
      </div>

    </div>
  );
}