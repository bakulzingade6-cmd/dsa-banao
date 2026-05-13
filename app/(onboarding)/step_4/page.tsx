"use client";

import { useState } from "react";
import { ArrowLeft, Eye, Code2, Scale, Trophy, Bot, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

type LearningStyle = "visual" | "practice" | "balanced" | "competitive";

const STYLES = [
  { id: "visual", title: "Visual", icon: Eye, iconBg: "bg-orange-500", iconColor: "text-slate-900" },
  { id: "practice", title: "Practice", icon: Code2, iconBg: "bg-[#55C602]", iconColor: "text-white" },
  { id: "balanced", title: "Balanced", icon: Scale, iconBg: "bg-blue-400", iconColor: "text-slate-900" },
  { id: "competitive", title: "Competitive", icon: Trophy, iconBg: "bg-red-500", iconColor: "text-slate-900" },
];

export default function Step4Page() {
  const router = useRouter();
  // Defaulting to "practice" to match your UI mockup
  const [selected, setSelected] = useState<LearningStyle>("practice");

  const handleContinue = () => {
    router.push('/step_5');
    console.log("Proceeding with learning style:", selected);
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
        <Link href="/step_3" className="p-2 bg-white rounded-full shadow-sm border border-slate-100 hover:bg-slate-50 transition-colors">
          <ArrowLeft className="w-5 h-5 text-slate-600" />
        </Link>
        
        <div className="flex-1 space-y-1.5">
          <span className="text-[10px] font-black text-slate-500 tracking-widest uppercase">
            Step 4 of 7
          </span>
          <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden">
            {/* 4/7th width progress (~57%) */}
            <div className="w-[57%] h-full bg-[#55C602] rounded-full"></div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col max-w-md mx-auto w-full">
        
        {/* Mascot Visual */}
        <div className="flex justify-center mb-6">
          {/* Recreating the dark squarish app-icon style mascot */}
          <div className="w-20 h-20 bg-gradient-to-b from-slate-800 to-slate-950 rounded-3xl flex items-center justify-center relative border border-slate-700 shadow-xl shadow-slate-900/20">
             <Bot className="w-10 h-10 text-[#55C602]" />
             {/* Tiny top glare effect */}
             <div className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-1 bg-white/20 blur-[2px] rounded-full"></div>
          </div>
        </div>

        <div className="text-center mb-10">
          <h1 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight mb-2">
            How do you prefer to learn?
          </h1>
          <p className="text-slate-500 font-medium text-sm md:text-base px-4">
            {"We'll tailor your quests and challenges to match your unique style."}
          </p>
        </div>

        {/* 2x2 Selection Grid */}
        <div className="grid grid-cols-2 gap-4 mb-12">
          {STYLES.map((style) => {
            const isSelected = selected === style.id;
            
            return (
              <button 
                key={style.id}
                onClick={() => setSelected(style.id as LearningStyle)}
                className={`relative flex flex-col items-center justify-center p-6 rounded-[28px] transition-all duration-200 border-2 aspect-square ${
                  isSelected 
                    ? "bg-[#6EED48] border-[#6EED48] shadow-lg shadow-[#6EED48]/20 scale-[1.02]" 
                    : "bg-white border-transparent shadow-sm hover:border-slate-200 hover:shadow-md"
                }`}
              >
                {/* Top Right Checkmark for Selected State */}
                {isSelected && (
                  <div className="absolute top-3 right-3 bg-white rounded-full">
                    <CheckCircle2 className="w-5 h-5 text-[#55C602]" />
                  </div>
                )}

                {/* Icon Circle */}
                <div 
                  className={`w-14 h-14 rounded-full flex items-center justify-center mb-4 transition-colors ${
                    isSelected ? "bg-white/50" : style.iconBg
                  }`}
                >
                  <style.icon className={`w-6 h-6 ${isSelected ? "text-[#2E6B01]" : style.iconColor}`} strokeWidth={2.5} />
                </div>
                
                {/* Label */}
                <h3 className={`font-bold text-base ${isSelected ? "text-slate-900" : "text-slate-800"}`}>
                  {style.title}
                </h3>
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