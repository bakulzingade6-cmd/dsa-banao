"use client";

import { useState } from "react";
import { ArrowLeft, Timer, Zap, Target, Flame, Bot, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

type TimeCommitment = "15m" | "30m" | "1h" | "2h";

const OPTIONS = [
  { id: "15m", title: "15 mins", sub: "Casual learning", icon: Timer, iconColor: "text-blue-500", bg: "bg-blue-50" },
  { id: "30m", title: "30 mins", sub: "Regular habit", icon: Zap, iconColor: "text-[#55C602]", bg: "bg-green-50" },
  { id: "1h", title: "1 hour", sub: "Serious progress", icon: Target, iconColor: "text-orange-500", bg: "bg-orange-50" },
  { id: "2h", title: "2+ hours", sub: "Intense mastery", icon: Flame, iconColor: "text-slate-900", bg: "bg-slate-200" },
];

export default function Step3Page() {
  const router = useRouter();
  const [selected, setSelected] = useState<TimeCommitment>("30m");

  const handleContinue = () => {
     router.push('/step_4');
    console.log("Proceeding with commitment:", selected);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="flex-1 flex flex-col p-6 pt-8 md:pt-12 min-h-screen"
    >
      
      {/* Top Header: Back Button & Progress Bar */}
      <div className="flex items-center gap-4 mb-8">
        <Link href="/step_2" className="p-2 bg-white rounded-full shadow-sm border border-slate-100 hover:bg-slate-50 transition-colors">
          <ArrowLeft className="w-5 h-5 text-slate-600" />
        </Link>
        
        <div className="flex-1 space-y-1.5">
          <span className="text-[10px] font-black text-slate-500 tracking-widest uppercase">
            Step 3 of 7
          </span>
          <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden">
            {/* 3/7th width progress (~42%) */}
            <div className="w-[42%] h-full bg-[#55C602] rounded-full"></div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col max-w-md mx-auto w-full">
        
        {/* Mascot Visual */}
        <div className="flex justify-center mb-6">
          <div className="relative">
             {/* Circular glow effect behind mascot */}
            <div className="absolute inset-0 bg-[#55C602]/20 blur-3xl rounded-full scale-150"></div>
            <div className="w-24 h-24 bg-slate-900 rounded-full flex items-center justify-center relative z-10 border-4 border-white shadow-xl">
              <Bot className="w-12 h-12 text-[#55C602]" />
            </div>
          </div>
        </div>

        <h1 className="text-2xl md:text-3xl font-black text-slate-900 text-center mb-10 tracking-tight">
          How much time can you <br /> invest daily?
        </h1>

        {/* Selection Cards */}
        <div className="space-y-4 mb-12">
          {OPTIONS.map((opt) => {
            const isSelected = selected === opt.id;
            return (
              <button 
                key={opt.id}
                onClick={() => setSelected(opt.id as TimeCommitment)}
                className={`w-full flex items-center p-5 rounded-2xl transition-all duration-200 border-2 ${
                  isSelected 
                    ? "bg-[#6EED48] border-[#6EED48] shadow-lg shadow-[#6EED48]/20 scale-[1.02]" 
                    : "bg-white border-transparent shadow-sm hover:border-slate-200"
                }`}
              >
                <div className={`w-10 h-10 rounded-full flex items-center justify-center mr-4 ${isSelected ? "bg-white/80" : opt.bg}`}>
                  <opt.icon className={`w-5 h-5 ${opt.iconColor}`} />
                </div>
                <div className="text-left flex-1">
                  <h3 className={`font-bold text-[17px] ${isSelected ? "text-slate-900" : "text-slate-800"}`}>
                    {opt.title}
                  </h3>
                  <p className={`text-sm font-medium ${isSelected ? "text-slate-700" : "text-slate-500"}`}>
                    {opt.sub}
                  </p>
                </div>
                {isSelected && <CheckCircle2 className="w-6 h-6 text-white fill-white/20" />}
              </button>
            );
          })}
        </div>

        {/* Bottom Continue Button */}
        <div className="mt-auto pb-8 pt-4">
          <button 
            onClick={handleContinue}
            className="w-full bg-[#2E6B01] hover:bg-[#245201] text-white font-bold py-4 rounded-2xl transition-colors shadow-lg shadow-[#2E6B01]/20 active:scale-[0.98]"
          >
            Continue
          </button>
        </div>

      </div>
    </motion.div>
  );
}