import { User } from "lucide-react";
import Link from "next/link";

export default function OutsmartSection() {
  return (
    <section className="w-full bg-[#F8F9FA] py-20 px-6 lg:px-12 overflow-hidden">
      <div className="max-w-[1400px] mx-auto flex flex-col lg:flex-row items-center justify-between gap-16 lg:gap-24">
        
        {/* Left Column: Floating Cards Visual */}
        <div className="flex-1 w-full flex items-center justify-center relative min-h-[400px] lg:min-h-[500px]">
          
          {/* Card 1: Marcus L. (Tilted Left) */}
          <div className="absolute top-10 lg:top-20 left-4 md:left-24 lg:left-12 bg-white rounded-[32px] p-6 shadow-xl shadow-slate-200/50 transform -rotate-12 hover:-rotate-6 transition-transform duration-300 flex flex-col items-center w-40 md:w-48 z-10">
            {/* Avatar Placeholder */}
            <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-gradient-to-br from-slate-700 to-slate-900 flex items-center justify-center border-4 border-white shadow-md mb-4 overflow-hidden">
              <User className="w-10 h-10 text-white/80" />
            </div>
            <span className="font-bold text-slate-900 text-sm md:text-base">Marcus L.</span>
          </div>

          {/* Card 2: Elena R. (Tilted Right with Green Border) */}
          <div className="absolute bottom-10 lg:bottom-20 right-4 md:right-24 lg:right-12 bg-white rounded-[32px] p-6 shadow-2xl shadow-[#55C602]/10 border-2 border-[#55C602] transform rotate-12 hover:rotate-6 transition-transform duration-300 flex flex-col items-center w-48 md:w-56 z-20">
            {/* Avatar Placeholder */}
            <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-gradient-to-br from-slate-800 to-black flex items-center justify-center border-4 border-white shadow-md mb-4 overflow-hidden">
              <User className="w-10 h-10 text-white/80" />
            </div>
            <span className="font-bold text-slate-900 text-base md:text-lg mb-2">Elena R.</span>
            <div className="bg-[#55C602] text-white text-[10px] md:text-xs font-black px-4 py-1.5 rounded-full uppercase tracking-wider">
              Challenged You
            </div>
          </div>
          
          {/* Decorative background blob (optional, helps ground the floating cards) */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-slate-200/50 rounded-full blur-3xl -z-10"></div>

        </div>

        {/* Right Column: Text Content */}
        <div className="flex-1 w-full space-y-8 text-center lg:text-left">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.1]">
            Outsmart your friends.
          </h2>
          
          <p className="text-lg md:text-xl text-slate-600 leading-relaxed max-w-lg mx-auto lg:mx-0 font-medium">
            {"Add friends to your circle and launch private 1-on-1 duels. Prove who's the true algorithm master in high-stakes coding showdowns."}
          </p>

          <div className="pt-4">
            <Link 
              href="/social" 
              className="inline-block bg-[#00678F] hover:bg-[#004E6E] text-white px-8 py-4 rounded-full font-bold text-lg transition-all shadow-lg shadow-[#00678F]/20"
            >
              Find Study Buddies
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}