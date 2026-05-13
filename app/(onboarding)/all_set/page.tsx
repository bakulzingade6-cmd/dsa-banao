"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Play, Bot } from "lucide-react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";

export default function AllSetPage() {
  const router = useRouter();

  // Trigger the Confetti Effect when the page loads
  useEffect(() => {
    const duration = 2.5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 60 }; // z-index increased to sit above fixed background

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval = setInterval(function () {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      
      // Fire from the left side
      confetti(
        Object.assign({}, defaults, {
          particleCount,
          origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
          colors: ['#55C602', '#005A82', '#F59E0B'] 
        })
      );
      
      // Fire from the right side
      confetti(
        Object.assign({}, defaults, {
          particleCount,
          origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
          colors: ['#55C602', '#005A82', '#F59E0B'] 
        })
      );
    }, 250);

    return () => clearInterval(interval);
  }, []);

  return (
    // 🚀 FIX: Changed to `fixed inset-0 w-screen h-screen bg-[#F8F9FA]` 
    // This forces the page to break out of the layout bounds and take over the full screen!
    <div className="fixed inset-0 w-screen h-screen flex flex-col items-center justify-center p-6 bg-[#F8F9FA] overflow-hidden z-50">
      
      {/* Background Glows (Green Top-Left, Blue Bottom-Right) */}
      <div className="absolute -top-[10%] -left-[10%] w-[50%] h-[50%] bg-[#55C602]/20 blur-[120px] rounded-full pointer-events-none z-0"></div>
      <div className="absolute -bottom-[10%] -right-[10%] w-[50%] h-[50%] bg-[#005A82]/15 blur-[120px] rounded-full pointer-events-none z-0"></div>

      {/* Main Card */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="bg-white p-10 md:p-12 rounded-[40px] shadow-2xl shadow-slate-200/50 max-w-md w-full text-center relative z-10 border border-slate-100"
      >
        
        {/* Mascot with Intense Orange Glow */}
        <div className="relative w-32 h-32 mx-auto mb-8">
          <div className="absolute inset-0 bg-orange-400/40 blur-2xl rounded-full scale-125"></div>
          <div className="w-full h-full bg-slate-950 rounded-full border-4 border-white shadow-xl flex items-center justify-center relative z-10 overflow-hidden">
            <Bot className="w-16 h-16 text-orange-400" />
          </div>
        </div>

        {/* Text Content */}
        <h1 className="text-3xl font-black text-slate-900 tracking-tight mb-4">
          {"You're all set."}
        </h1>
        <p className="text-slate-500 font-medium leading-relaxed mb-10 px-2">
          Your personalized journey is ready. Start completing missions and climb the leaderboard.
        </p>

        {/* Enter Arena Button */}
        <button 
          onClick={() => router.push('/level_up')} 
          className="w-full flex items-center justify-center gap-2 bg-[#2E6B01] hover:bg-[#245201] text-white font-bold py-4 rounded-2xl transition-colors shadow-lg shadow-[#2E6B01]/20 active:scale-[0.98]"
        >
          Enter Arena <Play className="w-4 h-4 fill-white" />
        </button>

      </motion.div>
    </div>
  );   
}