import { Bot, Rocket, TrendingUp, Trophy, Zap } from "lucide-react";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="w-full max-w-[1440px] mx-auto px-6 lg:px-12 py-12 lg:py-24 flex flex-col lg:flex-row items-center justify-between gap-16 lg:gap-8">
      
      {/* Left Column: Copy & CTAs */}
      <div className="flex-1 space-y-8 relative z-10 w-full">
        <h1 className="text-5xl md:text-6xl lg:text-7xl xl:text-[80px] font-black text-slate-900 leading-[1.05] tracking-tight">
          Play your way <br />
          to <span className="text-[#55C602] italic">mastering <br /> DSA.</span>
        </h1>
        
        <p className="text-lg md:text-xl text-slate-600 max-w-xl leading-relaxed">
          Ditch the boring textbooks. Level up your coding skills through interactive arena battles, real-time visualizers, and time-based missions.
        </p>

        {/* Buttons & Floating Robot */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6 relative pt-4">
          {/* Floating Robot Icon (Hidden on very small screens to avoid clutter) */}
          <div className="hidden sm:flex absolute -top-10 left-32 bg-white p-2.5 rounded-2xl shadow-xl border border-slate-100 z-20 animate-bounce">
            <Bot className="w-7 h-7 text-[#55C602]" />
          </div>

          <Link 
            href="/signup" 
            className="w-full sm:w-auto text-center bg-[#55C602] hover:bg-[#45a002] text-white px-8 py-4 rounded-full font-bold text-lg transition-all shadow-xl shadow-[#55C602]/20"
          >
            Start Your Journey
          </Link>
          <button className="w-full sm:w-auto text-center text-slate-800 font-bold px-6 py-4 hover:text-[#55C602] transition-colors">
            Watch Demo
          </button>
        </div>

        {/* Features Footer */}
        <div className="flex flex-wrap items-center gap-6 pt-8">
          <div className="flex items-center gap-2 text-[#55C602] font-black tracking-wide text-sm">
            <Rocket className="w-5 h-5" /> PLAY
          </div>
          <div className="flex items-center gap-2 text-[#005A82] font-black tracking-wide text-sm">
            <TrendingUp className="w-5 h-5" /> PROGRESS
          </div>
          <div className="flex items-center gap-2 text-[#B9770E] font-black tracking-wide text-sm">
            <Trophy className="w-5 h-5" /> WIN
          </div>
        </div>
      </div>

      {/* Right Column: Visual & Floating Card */}
      <div className="flex-1 relative w-full max-w-2xl lg:max-w-none mt-10 lg:mt-0 flex justify-end">
        {/* Main Green Visual */}
        <div className="w-full lg:w-[90%] aspect-square md:aspect-[4/3] lg:aspect-square xl:aspect-[4/3] bg-gradient-to-br from-[#1a3a0a] to-[#2E6B01] rounded-[40px] shadow-2xl relative overflow-hidden flex items-center justify-center border-8 border-white">
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#55C602] to-transparent"></div>
          
          {/* Decorative Grid */}
          <div className="grid grid-cols-6 gap-2 w-3/4 h-3/4 opacity-30">
             {Array.from({ length: 24 }).map((_, i) => (
               <div key={i} className="bg-[#55C602] rounded-sm mix-blend-overlay"></div>
             ))}
          </div>
        </div>

        {/* Overlapping "New Mission" Card */}
        <div className="absolute -bottom-8 left-0 lg:-left-12 bg-white p-5 md:p-6 rounded-3xl shadow-2xl border-4 border-[#55C602] max-w-[260px] md:max-w-xs z-20 transform -rotate-3 hover:rotate-0 transition-transform duration-300">
          <div className="flex items-center gap-3 md:gap-4 mb-3">
            <div className="bg-blue-100 p-2 md:p-2.5 rounded-full flex-shrink-0">
              <Zap className="w-4 h-4 md:w-5 md:h-5 text-blue-600 fill-blue-600" />
            </div>
            <h3 className="font-black text-slate-900 text-base md:text-lg">New Mission!</h3>
          </div>
          <p className="text-slate-600 text-xs md:text-sm font-medium leading-relaxed">
            Binary Search Tree balancing is now available.
          </p>
        </div>
      </div>

    </section>
  );
}