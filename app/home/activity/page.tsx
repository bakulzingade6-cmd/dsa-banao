"use client";

import { Users, Swords, Trophy, Star, Megaphone, Info } from "lucide-react";

export default function ActivityPage() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-black text-slate-900 tracking-tight">
          Your Timeline
        </h1>
        <p className="text-slate-500 font-medium mt-1">
          {"Catch up on what you've missed in the realm."}
        </p>
      </div>

      {/* Two-Column Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* LEFT COLUMN: Main Activity Feed (Takes up 2 columns) */}
        <div className="lg:col-span-2 space-y-10">
          
          {/* Section 1: Friend Challenges */}
          <section>
            <h3 className="text-lg font-black text-slate-800 flex items-center gap-2 mb-4">
              <Users className="w-5 h-5 text-[#005A82]" /> Friend Challenges
            </h3>
            
            <div className="space-y-4">
              {/* Challenge Card 1 */}
              <div className="bg-white rounded-[24px] p-6 shadow-sm border border-slate-100 flex flex-col sm:flex-row gap-5 items-start">
                {/* Avatar Icon */}
                <div className="w-14 h-14 rounded-full bg-[#9DCEFF] flex items-center justify-center flex-shrink-0">
                  <Swords className="w-7 h-7 text-[#005A82]" />
                </div>
                
                <div className="flex-1 w-full">
                  <div className="flex justify-between items-start mb-1">
                    <h4 className="font-bold text-slate-900 text-lg leading-tight pr-4">
                      Alpha_Byte just beat your score in Linked Lists!
                    </h4>
                    <span className="bg-[#9DCEFF] text-[#005A82] text-[10px] font-black px-2.5 py-1 rounded-md uppercase tracking-widest whitespace-nowrap">
                      High Stakes
                    </span>
                  </div>
                  <p className="text-sm font-medium text-slate-500 mb-4">
                    2 minutes ago • Recursive Jungle
                  </p>
                  
                  <div className="flex gap-3">
                    <button className="bg-[#2E6B01] hover:bg-[#245201] text-white px-5 py-2 rounded-full font-bold text-sm transition-colors shadow-md shadow-[#2E6B01]/20">
                      Revenge
                    </button>
                    <button className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-5 py-2 rounded-full font-bold text-sm transition-colors">
                      View Duel
                    </button>
                  </div>
                </div>
              </div>

              {/* Challenge Card 2 */}
              <div className="bg-white rounded-[24px] p-6 shadow-sm border border-slate-100 flex flex-col sm:flex-row gap-5 items-start">
                <div className="w-14 h-14 rounded-full border-2 border-slate-200 overflow-hidden flex-shrink-0 bg-slate-100">
                  <img src="https://api.dicebear.com/7.x/bottts/svg?seed=Cyber" alt="CyberBot" className="w-full h-full object-cover" />
                </div>
                
                <div className="flex-1 w-full">
                  <h4 className="font-bold text-slate-900 text-lg leading-tight mb-1">
                    CyberBot sent you a logic request!
                  </h4>
                  <p className="text-sm font-medium text-slate-500 mb-4">
                    1 hour ago • Binary Plains
                  </p>
                  <button className="bg-[#2E6B01] hover:bg-[#245201] text-white px-5 py-2 rounded-full font-bold text-sm transition-colors shadow-md shadow-[#2E6B01]/20">
                    Accept
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Section 2: Mission Updates */}
          <section>
            <h3 className="text-lg font-black text-slate-800 flex items-center gap-2 mb-4">
              <Trophy className="w-5 h-5 text-[#55C602]" /> Mission Updates
            </h3>
            
            <div className="bg-white rounded-[24px] p-6 shadow-sm border border-slate-100 flex flex-col sm:flex-row gap-5 items-start">
              <div className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                <Star className="w-7 h-7 text-[#55C602] fill-[#55C602]" />
              </div>
              
              <div className="flex-1 w-full">
                <h4 className="font-bold text-slate-900 text-lg leading-tight mb-1">
                  New Quest Unlocked: The Hash Map Fortress!
                </h4>
                <p className="text-sm font-medium text-slate-500 mb-4">
                  Your level 15 mastery opened a new portal.
                </p>
                <button className="bg-[#F59E0B] hover:bg-[#D97706] text-white px-5 py-2 rounded-full font-bold text-sm transition-colors shadow-md shadow-[#F59E0B]/20">
                  Begin Quest
                </button>
              </div>
            </div>
          </section>

          {/* Section 3: System Announcements */}
          <section>
            <h3 className="text-lg font-black text-slate-800 flex items-center gap-2 mb-4">
              <Megaphone className="w-5 h-5 text-orange-500" /> System Announcements
            </h3>
            
            <div className="bg-slate-50/80 rounded-[24px] p-6 border border-slate-100 flex flex-col sm:flex-row gap-5 items-start">
              <div className="w-14 h-14 rounded-full bg-white border border-slate-200 flex items-center justify-center flex-shrink-0">
                <Info className="w-6 h-6 text-slate-400" />
              </div>
              
              <div className="flex-1 w-full">
                <h4 className="font-bold text-slate-900 text-lg leading-tight mb-1">
                  Weekly League reset in 4 hours.
                </h4>
                <p className="text-sm font-medium text-slate-500">
                  Make sure to secure your top 10 spot for the bonus chest.
                </p>
              </div>
            </div>
          </section>

        </div>

        {/* RIGHT COLUMN: Global Activity & Goals (Takes up 1 column) */}
        <div className="space-y-6">
          
          {/* Global Activity Card */}
          <div className="bg-white rounded-[32px] p-6 shadow-sm border border-slate-100">
            <h3 className="font-bold text-xl text-slate-900 mb-6">Global Activity</h3>
            
            <div className="space-y-6">
              {/* Activity 1 */}
              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-full border-2 border-slate-100 overflow-hidden flex-shrink-0 bg-slate-50">
                  <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Pixel" alt="User" />
                </div>
                <div>
                  <p className="text-sm text-slate-700 leading-snug">
                    <span className="font-bold text-[#2E6B01]">Pixel_Wiz</span> just earned the <span className="font-bold text-orange-500">Dynamic Pro</span> badge!
                  </p>
                  <p className="text-xs font-medium text-slate-400 mt-1">3 mins ago</p>
                </div>
              </div>

              {/* Activity 2 */}
              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-full border-2 border-slate-100 overflow-hidden flex-shrink-0 bg-slate-50">
                  <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Zen" alt="User" />
                </div>
                <div>
                  <p className="text-sm text-slate-700 leading-snug">
                    <span className="font-bold text-[#2E6B01]">ZenMaster</span> climbed to <span className="font-bold text-[#55C602]">#3 in Global Leaderboard!</span>
                  </p>
                  <p className="text-xs font-medium text-slate-400 mt-1">12 mins ago</p>
                </div>
              </div>

              {/* Activity 3 */}
              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-full border-2 border-slate-100 overflow-hidden flex-shrink-0 bg-slate-50">
                  <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Leo" alt="User" />
                </div>
                <div>
                  <p className="text-sm text-slate-700 leading-snug">
                    <span className="font-bold text-[#2E6B01]">LeoCode</span> finished <span className="font-bold text-slate-900">Hard Quest: Binary Search Trees</span>
                  </p>
                  <p className="text-xs font-medium text-slate-400 mt-1">25 mins ago</p>
                </div>
              </div>
            </div>
            
            {/* Embedded Daily Goal Card (Matches the design inside the right column) */}
            <div className="mt-8 bg-[#2E6B01] rounded-2xl p-5 relative overflow-hidden shadow-lg shadow-[#2E6B01]/20">
              {/* Decorative faint glow */}
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-[#55C602] blur-3xl opacity-30 rounded-full"></div>
              
              <div className="flex justify-between items-center mb-4 relative z-10">
                <h4 className="text-white font-bold text-lg">Daily Goal</h4>
                <span className="bg-white/20 text-white text-xs font-black px-2 py-1 rounded-md">
                  2/3
                </span>
              </div>
              
              <div className="w-full h-2 bg-black/20 rounded-full overflow-hidden mb-4 relative z-10">
                <div className="w-[66%] h-full bg-[#6EED48] rounded-full"></div>
              </div>
              
              <p className="text-sm font-medium text-green-100 leading-snug relative z-10">
                Win one more duel to unlock your Daily Loot Crate!
              </p>
            </div>

          </div>
          
        </div>
      </div>
    </div>
  );
}