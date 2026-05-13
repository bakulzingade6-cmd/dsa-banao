import { ChevronUp, User } from "lucide-react";
import Link from "next/link";

export default function LeaderboardSection() {
  return (
    <section className="w-full bg-[#F8F9FA] py-20 px-6 lg:px-12">
      <div className="max-w-[1400px] mx-auto">
        
        {/* Top Content: Text & CTA Button */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12 lg:mb-16">
          <div className="max-w-2xl space-y-6">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-800 tracking-tight leading-[1.1]">
              Climb higher with every solve.
            </h2>
           <p className="text-lg md:text-xl text-slate-500 leading-relaxed font-medium">
  {"The leaderboard isn't just a list—it's a battlefield. See real-time rank movements as you and your peers compete for the top spot."}
</p>
          </div>
          
          <div className="pb-2">
            <Link 
  href="/signup" // <--- Update this from "/arena" to "/signup"
  className="inline-block bg-[#55C602] hover:bg-[#45a002] text-white px-8 py-4 rounded-full font-bold text-lg transition-all shadow-lg shadow-[#55C602]/20 whitespace-nowrap"
>
  Enter the Arena
</Link>
          </div>
        </div>

        {/* Bottom Content: Leaderboard Card */}
        <div className="bg-white rounded-[40px] p-4 md:p-8 shadow-xl shadow-slate-200/50 border border-slate-100">
          <div className="space-y-4">
            
            {/* Row 1: Rank 1 (Orange) */}
            <div className="flex items-center justify-between bg-slate-50 rounded-full p-2 pr-6 md:pr-8 border-l-[6px] border-[#D97706] transition-transform hover:-translate-y-1 duration-200">
              <div className="flex items-center gap-4 md:gap-6">
                <span className="text-2xl md:text-3xl font-black text-[#D97706] w-12 md:w-16 text-center">01</span>
                {/* Avatar Placeholder */}
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-gradient-to-br from-slate-700 to-slate-900 flex items-center justify-center border-2 border-[#D97706] shadow-sm flex-shrink-0">
                  <User className="w-5 h-5 text-white/80" />
                </div>
                <span className="font-bold text-slate-900 text-base md:text-xl">Alex Chen</span>
              </div>
              <div className="flex items-center gap-6">
                <span className="hidden md:block text-[11px] font-black text-[#D97706] tracking-widest uppercase">Legendary Tier</span>
                <span className="font-black text-[#D97706] text-base md:text-xl">12,840 XP</span>
              </div>
            </div>

            {/* Row 2: Rank 2 (Slate) */}
            <div className="flex items-center justify-between bg-slate-50 rounded-full p-2 pr-6 md:pr-8 border-l-[6px] border-slate-400 transition-transform hover:-translate-y-1 duration-200">
              <div className="flex items-center gap-4 md:gap-6">
                <span className="text-2xl md:text-3xl font-black text-slate-500 w-12 md:w-16 text-center">02</span>
                {/* Avatar Placeholder */}
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-gradient-to-br from-slate-600 to-slate-800 flex items-center justify-center border-2 border-slate-400 shadow-sm flex-shrink-0">
                  <User className="w-5 h-5 text-white/80" />
                </div>
                <span className="font-bold text-slate-900 text-base md:text-xl">Sarah Jenkins</span>
              </div>
              <span className="font-black text-slate-600 text-base md:text-xl">11,200 XP</span>
            </div>

            {/* Row 3: Current User (Green) */}
            <div className="flex items-center justify-between bg-[#F2FCEE] rounded-full p-2 pr-6 md:pr-8 border-l-[6px] border-[#55C602] transition-transform hover:-translate-y-1 duration-200 shadow-md shadow-[#55C602]/10 z-10 relative">
              <div className="flex items-center gap-4 md:gap-6">
                <div className="w-12 md:w-16 flex flex-col items-center justify-center text-[#55C602]">
                  <ChevronUp className="w-5 h-5 md:w-6 md:h-6 -mb-1 stroke-[4]" />
                  <span className="text-2xl md:text-3xl font-black leading-none">42</span>
                </div>
                {/* YOU Avatar */}
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-[#55C602] flex items-center justify-center text-white font-black text-xs border-2 border-white shadow-sm flex-shrink-0">
                  YOU
                </div>
                <span className="font-bold text-slate-900 text-base md:text-xl">Future Master</span>
              </div>
              <div className="flex items-center gap-4 md:gap-6">
                <div className="bg-[#55C602] text-white text-[11px] md:text-xs font-black px-3 py-1.5 rounded-full hidden sm:block tracking-wide">
                  +3 Ranks
                </div>
                <span className="font-black text-[#55C602] text-base md:text-xl">2,450 XP</span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}