"use client";

import { useState } from "react";
import { ArrowLeft, Briefcase, GraduationCap, Lightbulb, Trophy, Bot } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion"; // <--- Import Framer Motion

type Goal = "placements" | "scratch" | "problem_solving" | "competitive";

const GOALS = [
  { id: "placements", title: "Crack placements", icon: Briefcase, iconColor: "text-[#005A82]" },
  { id: "scratch", title: "Learn from scratch", icon: GraduationCap, iconColor: "text-[#2E6B01]" },
  { id: "problem_solving", title: "Improve problem solving", icon: Lightbulb, iconColor: "text-[#D97706]" },
  { id: "competitive", title: "Competitive coding", icon: Trophy, iconColor: "text-[#DC2626]" },
];

export default function Step2Page() {
  const router = useRouter();
  const [selected, setSelected] = useState<Goal>("competitive");

  const handleContinue = () => {
     router.push('/step_3');
    console.log("Proceeding with goal:", selected);
  };

  return (
    // Wrap the entire page in motion.div
    <motion.div 
      initial={{ opacity: 0, x: 20 }} // Start slightly to the right and transparent
      animate={{ opacity: 1, x: 0 }}  // Slide to center and become opaque
      transition={{ duration: 0.4, ease: "easeOut" }} // Smooth timing
      className="flex-1 flex flex-col p-6 pt-8 md:pt-12 min-h-screen"
    >
      
      {/* Top Header: Back Button & Progress Bar */}
      <div className="flex items-center gap-4 mb-12">
        <Link href="/step_1" className="p-2 bg-white rounded-full shadow-sm border border-slate-100 hover:bg-slate-50 transition-colors">
          <ArrowLeft className="w-5 h-5 text-slate-600" />
        </Link>
        
        <div className="flex-1 space-y-1.5">
          <span className="text-[10px] font-black text-slate-500 tracking-widest uppercase">
            Step 2 of 7
          </span>
          <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden">
            <div className="w-[28%] h-full bg-[#55C602] rounded-full"></div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col max-w-md mx-auto w-full">
        
        {/* Chat Bubble Header */}
        <div className="flex items-center gap-4 mb-10">
          <div className="w-14 h-14 bg-slate-900 rounded-full flex items-center justify-center flex-shrink-0 relative shadow-md">
            <Bot className="w-8 h-8 text-[#55C602]" />
            <div className="absolute bottom-0 right-0 w-4 h-4 bg-[#55C602] border-2 border-white rounded-full"></div>
          </div>
          
          <div className="bg-white px-6 py-4 rounded-3xl rounded-tl-sm shadow-sm border border-slate-100 w-full">
            <h2 className="text-lg font-black text-slate-900">{"What's your main goal?"}</h2>
            <p className="text-sm font-medium text-slate-500 mt-0.5">This helps us tailor your learning path.</p>
          </div>
        </div>

        {/* Selection Cards */}
        <div className="space-y-4 mb-16">
          {GOALS.map((goal) => {
            const isSelected = selected === goal.id;
            return (
              <button 
                key={goal.id}
                onClick={() => setSelected(goal.id as Goal)}
                className={`w-full flex items-center p-5 rounded-2xl transition-all duration-200 ${
                  isSelected 
                    ? "bg-[#6EED48] shadow-lg shadow-[#6EED48]/20 scale-[1.02]" 
                    : "bg-white shadow-sm border border-slate-100 hover:border-slate-300"
                }`}
              >
                <div className={`w-10 h-10 rounded-full flex items-center justify-center mr-4 bg-white/80 shadow-sm`}>
                  <goal.icon className={`w-5 h-5 ${goal.iconColor}`} />
                </div>
                <div className="text-left flex-1">
                  <h3 className="font-bold text-slate-900 text-[17px]">{goal.title}</h3>
                </div>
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