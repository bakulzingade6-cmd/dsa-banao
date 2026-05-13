import { Award, Lock, Medal } from "lucide-react";
import Link from "next/link";

export default function LevelUpSection() {
  return (
    <section className="w-full bg-[#F8F9FA] py-20 px-6 lg:px-12">
      <div className="max-w-[1400px] mx-auto flex flex-col-reverse lg:flex-row items-center justify-between gap-16 lg:gap-24">
        
        {/* Left Column: Visual UI Cards */}
        <div className="flex-1 w-full flex flex-col items-center lg:items-start max-w-xl relative">
          
          {/* Top Row: Tier Badges */}
          <div className="flex items-end justify-center gap-4 mb-6 w-full">
            {/* Bronze Tier (Past) */}
            <div className="bg-slate-100/80 rounded-[32px] p-6 flex flex-col items-center justify-center w-28 md:w-32 opacity-70">
              <div className="bg-[#f0dfd1] p-3 rounded-full mb-3">
                <Medal className="w-6 h-6 text-[#CD7F32]" />
              </div>
              <span className="text-[11px] font-black text-[#8B5A2B] tracking-widest uppercase">Bronze</span>
            </div>

            {/* Silver Tier (Current) */}
            <div className="bg-white rounded-[32px] p-6 flex flex-col items-center justify-center w-36 md:w-40 border-2 border-[#005A82] shadow-xl z-10 relative -bottom-2">
              <div className="bg-blue-100 p-3 rounded-full mb-3">
                <Award className="w-7 h-7 text-[#005A82]" />
              </div>
              <span className="text-xs font-black text-[#005A82] tracking-widest uppercase mb-1">Silver</span>
              <span className="text-sm font-bold text-slate-800">Current</span>
            </div>

            {/* Gold Tier (Locked) */}
            <div className="bg-slate-100/80 rounded-[32px] p-6 flex flex-col items-center justify-center w-28 md:w-32 opacity-70">
              <div className="bg-yellow-100/80 p-3 rounded-full mb-3">
                <Lock className="w-6 h-6 text-yellow-600" />
              </div>
              <span className="text-[11px] font-black text-yellow-700 tracking-widest uppercase">Gold</span>
            </div>
          </div>

          {/* Bottom Card: Progress Bar */}
          <div className="w-full bg-white rounded-[40px] p-8 shadow-xl shadow-slate-200/50 border border-slate-100">
            <span className="text-xs font-bold tracking-widest text-slate-500 uppercase mb-2 block">
              Global Ranking
            </span>
            
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 gap-2">
              <h3 className="text-4xl md:text-5xl font-black text-slate-800">
                Level 14
              </h3>
              <div className="text-left sm:text-right">
                <div className="text-xl font-black text-[#55C602]">
                  450 / 1000 XP
                </div>
                <div className="text-xs font-bold text-slate-500">
                  550 XP to Gold Tier
                </div>
              </div>
            </div>

            {/* Progress Bar Track */}
            <div className="w-full h-6 bg-slate-200 rounded-full overflow-hidden p-0.5 shadow-inner">
              {/* Progress Bar Fill */}
              <div className="h-full bg-gradient-to-r from-[#6EED48] to-[#55C602] w-[45%] rounded-full shadow-sm relative">
                {/* Optional: Add a subtle shine effect to the bar */}
                <div className="absolute top-0 left-0 right-0 h-1/3 bg-white/30 rounded-t-full"></div>
              </div>
            </div>
          </div>

        </div>

        {/* Right Column: Text Content */}
        <div className="flex-1 w-full space-y-8 text-center lg:text-left">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight">
            Level up your skills.
          </h2>
          
          <p className="text-lg md:text-xl text-slate-600 leading-relaxed max-w-lg mx-auto lg:mx-0 font-medium">
            Watch your profile evolve from a Novice to a Master. Every problem you solve earns you XP, unlocking higher tiers and exclusive rewards.
          </p>

          <div className="pt-4">
            <Link 
              href="/tiers" 
              className="inline-block bg-[#E2E4E7] hover:bg-[#D5D8DC] text-slate-800 px-8 py-4 rounded-full font-bold text-lg transition-colors"
            >
              Explore Tiers
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}