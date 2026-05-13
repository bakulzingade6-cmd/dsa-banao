"use client";

import { useState } from "react";
import { ArrowLeft, HelpCircle, TrendingUp, Flame, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

type Experience = "never" | "few" | "regularly";

const OPTIONS = [
  { id: "never", title: "Never", sub: "I'm just starting out", icon: HelpCircle, iconBg: "bg-slate-100", iconColor: "text-slate-500" },
  { id: "few", title: "A few", sub: "I know the basics", icon: TrendingUp, iconBg: "bg-green-100", iconColor: "text-[#2E6B01]" },
  { id: "regularly", title: "Regularly", sub: "I'm ready for a challenge", icon: Flame, iconBg: "bg-orange-100", iconColor: "text-orange-500" },
];

export default function Step5Page() {
  const router = useRouter();
  // Defaulting to "few" to match your UI mockup
  const [selected, setSelected] = useState<Experience>("few");

  const handleContinue = () => {
    router.push('/step_6');
    console.log("Proceeding with experience level:", selected);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="flex-1 flex flex-col p-6 pt-8 md:pt-12 min-h-screen"
    >
      
      {/* Top Header: Back Button & Progress Bar */}
      <div className="flex items-center gap-4 mb-16">
        <Link href="/step_4" className="p-2 bg-white rounded-full shadow-sm border border-slate-100 hover:bg-slate-50 transition-colors">
          <ArrowLeft className="w-5 h-5 text-slate-600" />
        </Link>
        
        <div className="flex-1 space-y-1.5">
          <span className="text-[10px] font-black text-slate-500 tracking-widest uppercase">
            Step 5 of 7
          </span>
          <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden">
            {/* 5/7th width progress (~71%) */}
            <div className="w-[71%] h-full bg-[#55C602] rounded-full"></div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col max-w-md mx-auto w-full">
        
        <h1 className="text-3xl md:text-4xl font-black text-slate-900 text-center mb-10 tracking-tight leading-tight">
          Have you solved DSA <br className="hidden sm:block" /> problems before?
        </h1>

        {/* Selection Cards */}
        <div className="space-y-4 mb-auto">
          {OPTIONS.map((opt) => {
            const isSelected = selected === opt.id;
            return (
              <button 
                key={opt.id}
                onClick={() => setSelected(opt.id as Experience)}
                className={`w-full flex items-center p-5 rounded-3xl transition-all duration-200 border-2 ${
                  isSelected 
                    ? "bg-[#6EED48] border-[#6EED48] shadow-lg shadow-[#6EED48]/20 scale-[1.02]" 
                    : "bg-white border-transparent shadow-md hover:border-slate-200"
                }`}
              >
                <div className={`w-12 h-12 rounded-full flex items-center justify-center mr-4 transition-colors ${isSelected ? "bg-white" : opt.iconBg}`}>
                  <opt.icon className={`w-6 h-6 ${isSelected ? "text-[#2E6B01]" : opt.iconColor}`} />
                </div>
                
                <div className="text-left flex-1">
                  <h3 className="font-bold text-lg text-slate-900">
                    {opt.title}
                  </h3>
                  <p className={`text-sm font-medium ${isSelected ? "text-slate-800" : "text-slate-500"}`}>
                    {opt.sub}
                  </p>
                </div>
                
                {/* White Checkmark with Green Tick */}
                {isSelected && (
                  <CheckCircle2 className="w-6 h-6 text-[#55C602] fill-white" />
                )}
              </button>
            );
          })}
        </div>

        {/* Bottom Continue Button */}
        <div className="mt-12 pb-8 pt-4">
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