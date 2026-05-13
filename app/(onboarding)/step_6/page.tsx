"use client";

import { useState } from "react";
import { ArrowLeft, Trophy, Users, Coffee, Rocket, Bot, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

type CompetitionPref = "yes" | "sometimes" | "no";

const OPTIONS = [
  { id: "yes", title: "Yes", icon: Trophy, iconBg: "bg-green-100", iconColor: "text-[#55C602]" },
  { id: "sometimes", title: "Sometimes", icon: Users, iconBg: "bg-blue-100", iconColor: "text-blue-500" },
  { id: "no", title: "Not really", icon: Coffee, iconBg: "bg-orange-100", iconColor: "text-orange-500" },
];

export default function Step6Page() {
  const router = useRouter();
  // Defaulting to "yes" for the initial state
  const [selected, setSelected] = useState<CompetitionPref>("yes");

  const handleFinish = () => {
    // In the future, this is where you'd save all onboarding data to your database
    // and redirect them to the main dashboard!
    // router.push('/dashboard');
    router.push('/step_7'); 
    console.log("Onboarding complete! Compete preference:", selected);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="flex-1 flex flex-col p-6 pt-8 md:pt-12 min-h-screen relative overflow-hidden"
    >
      
      {/* Top Header: Back Button & Progress Bar */}
      <div className="flex items-center gap-4 mb-16 relative z-10 w-full max-w-2xl mx-auto">
        <Link href="/step_5" className="p-2 bg-white rounded-full shadow-sm border border-slate-100 hover:bg-slate-50 transition-colors">
          <ArrowLeft className="w-5 h-5 text-slate-600" />
        </Link>
        
        <div className="flex-1 space-y-1.5">
          <span className="text-[10px] font-black text-slate-500 tracking-widest uppercase">
            Step 6 of 7
          </span>
          <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden">
            {/* 6/7th width progress (~85%) */}
            <div className="w-[85%] h-full bg-[#55C602] rounded-full"></div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col max-w-md mx-auto w-full relative z-10">
        
        <h1 className="text-3xl md:text-4xl font-black text-slate-900 text-center mb-10 tracking-tight leading-tight">
          Do you like competing <br className="hidden sm:block" /> with others?
        </h1>

        {/* Selection Cards */}
        <div className="space-y-4 mb-auto">
          {OPTIONS.map((opt) => {
            const isSelected = selected === opt.id;
            return (
              <button 
                key={opt.id}
                onClick={() => setSelected(opt.id as CompetitionPref)}
                className={`w-full flex items-center p-5 rounded-3xl transition-all duration-200 border-2 ${
                  isSelected 
                    ? "bg-white border-[#55C602] shadow-lg shadow-[#55C602]/10 scale-[1.02]" 
                    : "bg-white border-transparent shadow-sm hover:border-slate-200"
                }`}
              >
                <div className={`w-12 h-12 rounded-full flex items-center justify-center mr-4 transition-colors ${opt.iconBg}`}>
                  <opt.icon className={`w-6 h-6 ${opt.iconColor}`} />
                </div>
                
                <div className="text-left flex-1">
                  <h3 className="font-bold text-lg text-slate-900">
                    {opt.title}
                  </h3>
                </div>
                
                {/* Checkmark */}
                {isSelected && (
                  <CheckCircle2 className="w-6 h-6 text-[#55C602]" />
                )}
              </button>
            );
          })}
        </div>

        {/* Bottom Finish Button */}
        <div className="mt-12 pb-8 pt-4">
          <button 
            onClick={handleFinish}
            className="w-full flex items-center justify-center gap-2 bg-[#2E6B01] hover:bg-[#245201] text-white font-bold py-4 rounded-2xl transition-colors shadow-lg shadow-[#2E6B01]/20 active:scale-[0.98]"
          >
            Finish Setup <Rocket className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Floating Mascot (Desktop/Tablet) */}
      <div className="fixed bottom-6 right-6 md:bottom-12 md:right-12 hidden sm:flex items-end gap-3 z-20">
        {/* Chat Bubble */}
        <div className="bg-white px-5 py-3 rounded-2xl rounded-br-sm shadow-xl border border-slate-100 mb-4 animate-bounce">
          <span className="text-sm font-bold text-[#2E6B01]">Almost done!</span>
        </div>
        
        {/* Mascot Avatar */}
        <div className="w-20 h-20 bg-slate-950 rounded-full border-4 border-white shadow-2xl flex items-center justify-center overflow-hidden">
           <Bot className="w-10 h-10 text-[#55C602]" />
        </div>
      </div>

    </motion.div>
  );
}