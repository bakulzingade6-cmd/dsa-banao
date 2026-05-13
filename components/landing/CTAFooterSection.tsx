import { Bot } from "lucide-react";
import Link from "next/link";

export default function CTAFooterSection() {
  return (
    <div className="relative bg-[#55C602] pt-24 md:pt-32 flex flex-col items-center mt-12">
      
      {/* --- CTA Section --- */}
      <section className="w-full max-w-[1000px] mx-auto px-6 lg:px-12 flex flex-col items-center text-center pb-32">
        
        {/* Robot & Speech Bubble */}
        <div className="flex flex-col items-center mb-8 relative">
          <div className="w-16 h-16 rounded-[20px] border-2 border-white/40 flex items-center justify-center mb-4 bg-white/10 backdrop-blur-sm shadow-sm">
            <Bot className="w-8 h-8 text-white" />
          </div>
          
          <div className="bg-white px-5 py-2.5 rounded-full relative shadow-xl">
            <span className="text-[#55C602] font-black text-sm tracking-wide">{"Let's begin."}</span>
            {/* Speech bubble tail pointing UP to the bot */}
            <div className="absolute -top-2 left-1/2 -translate-x-1/2 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-b-[8px] border-b-white"></div>
          </div>
        </div>

        {/* Headings */}
        <h2 className="text-4xl md:text-5xl lg:text-7xl font-black text-white tracking-tight mb-6 leading-[1.1]">
          Start playing. Start improving.
        </h2>
        <p className="text-lg md:text-xl text-white/90 font-medium max-w-2xl mx-auto mb-12">
          Join 500k+ engineers mastering DSA through play. Your first mission is waiting.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
          <Link 
            href="/signup" 
            className="w-full sm:w-auto bg-white text-[#55C602] px-10 py-4 rounded-full font-bold text-lg hover:bg-slate-50 transition-colors shadow-lg"
          >
            Start Your Journey
          </Link>
          <button className="w-full sm:w-auto bg-[#2E6B01] text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-[#245201] transition-colors shadow-lg border border-[#2E6B01]">
            Claim Daily Bonus
          </button>
        </div>
      </section>

      {/* --- Footer Section --- */}
      <footer className="w-full bg-white rounded-t-[40px] px-6 lg:px-12 py-12 md:py-16 mt-auto shadow-[0_-10px_40px_rgba(0,0,0,0.05)]">
        <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row items-center md:items-start justify-between gap-8">
          
          {/* Brand Info */}
          <div className="text-center md:text-left space-y-1">
            <h3 className="text-2xl font-black text-slate-900 tracking-tight">Toybox Learning</h3>
            <p className="text-slate-500 font-medium text-sm md:text-base">
              Master the code. Win the game.
            </p>
            <p className="text-slate-400 text-xs font-medium pt-4">
              © {new Date().getFullYear()} AlgoQuest Inc.
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-wrap justify-center items-center gap-6 md:gap-10 pt-2">
            <Link href="/missions" className="text-slate-500 hover:text-[#55C602] font-bold text-sm transition-colors">
              Missions
            </Link>
            <Link href="/leaderboard" className="text-slate-500 hover:text-[#55C602] font-bold text-sm transition-colors">
              Leaderboard
            </Link>
            <Link href="/privacy" className="text-slate-500 hover:text-[#55C602] font-bold text-sm transition-colors">
              Privacy
            </Link>
          </div>
          
        </div>
      </footer>
    </div>
  );
}