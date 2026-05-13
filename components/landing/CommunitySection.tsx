import { Zap, User } from "lucide-react";
import Link from "next/link";

export default function CommunitySection() {
  return (
    <section className="w-full bg-[#F8F9FA] py-20 px-6 lg:px-12">
      <div className="max-w-[1400px] mx-auto">
        
        {/* Top Stats Section */}
        <div className="text-center mb-16 md:mb-24">
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight mb-12">
            {"Learn with the World's Best"}
          </h2>
          
          <div className="flex flex-col md:flex-row items-center justify-center gap-12 md:gap-24">
            {/* Stat 1 */}
            <div className="flex flex-col items-center">
              <span className="text-5xl md:text-6xl font-black text-[#55C602] tracking-tighter mb-2">
                500,000+
              </span>
              <span className="text-xs md:text-sm font-bold text-slate-500 tracking-widest uppercase">
                Engineers
              </span>
            </div>

            {/* Stat 2 */}
            <div className="flex flex-col items-center">
              <span className="text-5xl md:text-6xl font-black text-[#005A82] tracking-tighter mb-2">
                12,000+
              </span>
              <span className="text-xs md:text-sm font-bold text-slate-500 tracking-widest uppercase">
                Discord Members
              </span>
            </div>

            {/* Stat 3 */}
            <div className="flex flex-col items-center">
              <span className="text-5xl md:text-6xl font-black text-[#B9770E] tracking-tighter mb-2">
                4.9/5
              </span>
              <span className="text-xs md:text-sm font-bold text-slate-500 tracking-widest uppercase">
                User Rating
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Cards Section */}
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Left Card: Global Activity */}
          <div className="flex-1 bg-[#F4F5F7] rounded-[40px] p-8 md:p-10 relative overflow-hidden border border-slate-200/60">
            {/* Thick Green Left Border */}
            <div className="absolute top-8 bottom-8 left-0 w-3 bg-[#55C602] rounded-r-xl"></div>
            
            <div className="flex items-center justify-between mb-10 pl-6">
              <div className="flex items-center gap-3">
                <Zap className="w-6 h-6 text-[#55C602] fill-[#55C602]" />
                <h3 className="text-2xl md:text-3xl font-black text-slate-800">Global Activity</h3>
              </div>
              <div className="bg-[#55C602] text-white text-[11px] font-black px-4 py-1.5 rounded-full tracking-widest uppercase">
                Live
              </div>
            </div>

            <div className="space-y-8 pl-6">
              {/* Activity 1 */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-slate-200 border-2 border-white shadow-sm flex items-center justify-center flex-shrink-0 overflow-hidden">
                   <User className="w-6 h-6 text-slate-500" />
                </div>
                <div>
                  <p className="text-slate-800 font-medium text-sm md:text-base">
                    <span className="font-bold">Marcus L.</span> solved <span className="text-[#55C602] font-bold">Hash Table Collision</span>
                  </p>
                  <p className="text-xs text-slate-500 font-medium mt-1">2 minutes ago</p>
                </div>
              </div>

              {/* Activity 2 */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-slate-800 border-2 border-white shadow-sm flex items-center justify-center flex-shrink-0 overflow-hidden">
                   <User className="w-6 h-6 text-slate-300" />
                </div>
                <div>
                  <p className="text-slate-800 font-medium text-sm md:text-base">
                    <span className="font-bold">Sarah Jenkins</span> earned <span className="text-[#55C602] font-bold">Quick Sort Master</span> badge
                  </p>
                  <p className="text-xs text-slate-500 font-medium mt-1">5 minutes ago</p>
                </div>
              </div>

              {/* Activity 3 */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-[#005A82] border-2 border-white shadow-sm flex items-center justify-center flex-shrink-0 overflow-hidden">
                   <User className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-slate-800 font-medium text-sm md:text-base">
                    <span className="font-bold">Alex Chen</span> just hit <span className="text-[#55C602] font-bold">Level 50</span>
                  </p>
                  <p className="text-xs text-slate-500 font-medium mt-1">12 minutes ago</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Card: Discord CTA */}
          <div className="flex-1 bg-[#5865F2] rounded-[40px] p-8 md:p-12 relative overflow-hidden shadow-xl shadow-[#5865F2]/20 flex flex-col justify-center">
            
            {/* Decorative Background Circle */}
            <div className="absolute -bottom-24 -right-12 w-64 h-64 md:w-80 md:h-80 bg-white/10 rounded-full blur-xl"></div>
            <div className="absolute -bottom-24 -right-12 w-64 h-64 md:w-80 md:h-80 bg-[#4752C4] rounded-full"></div>

            <div className="relative z-10">
              <h3 className="text-3xl md:text-4xl font-black text-white mb-4">
                Join Our Discord
              </h3>
              <p className="text-white/90 text-lg mb-10 max-w-sm leading-relaxed">
                Get instant help from mentors, participate in weekly code reviews, and find your next study buddy.
              </p>

              <Link 
                href="/discord" 
                className="inline-block bg-white text-[#5865F2] hover:bg-slate-50 px-8 py-4 rounded-full font-bold text-lg transition-colors shadow-lg shadow-black/10 mb-10"
              >
                Open Discord Invite
              </Link>

              {/* Avatar Cluster */}
              <div className="flex items-center">
                <div className="flex -space-x-3">
                  <div className="w-10 h-10 rounded-full bg-slate-200 border-2 border-[#5865F2] flex items-center justify-center z-30"><User className="w-5 h-5 text-slate-500" /></div>
                  <div className="w-10 h-10 rounded-full bg-slate-800 border-2 border-[#5865F2] flex items-center justify-center z-20"><User className="w-5 h-5 text-white" /></div>
                  <div className="w-10 h-10 rounded-full bg-[#005A82] border-2 border-[#5865F2] flex items-center justify-center z-10"><User className="w-5 h-5 text-white" /></div>
                </div>
                <div className="ml-4 text-white font-bold text-sm bg-white/20 px-3 py-1.5 rounded-full backdrop-blur-sm">
                  +12k
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}