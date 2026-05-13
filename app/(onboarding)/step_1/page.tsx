"use client";

import { useState } from "react";
import { ArrowLeft, Droplet, Flame, Rocket, CheckCircle2, Bot } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion"; // <--- Import Framer Motion

type Level = "beginner" | "intermediate" | "advanced";

export default function Step1Page() {
  const router = useRouter();
  const [selected, setSelected] = useState<Level>("intermediate");

  const handleContinue = () => {
    router.push('/step_2'); 
  };

  return (
    // Wrap the entire page in motion.div
    <motion.div 
      initial={{ opacity: 0, x: 20 }} // Start slightly to the right and transparent
      animate={{ opacity: 1, x: 0 }}  // Slide to center and become opaque
      transition={{ duration: 0.4, ease: "easeOut" }} // Smooth timing
      className="flex-1 flex flex-col p-6 pt-8 md:pt-12"
    >
      
      {/* Top Header: Back Button & Progress Bar */}
      <div className="flex items-center gap-4 mb-12">
        <Link href="/" className="p-2 bg-white rounded-full shadow-sm border border-slate-100 hover:bg-slate-50 transition-colors">
          <ArrowLeft className="w-5 h-5 text-slate-600" />
        </Link>
        
        <div className="flex-1 space-y-1.5">
          <span className="text-[10px] font-black text-slate-500 tracking-widest uppercase">
            Step 1 of 7
          </span>
          <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden">
            <div className="w-[14%] h-full bg-[#55C602] rounded-full"></div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col max-w-md mx-auto w-full">
        
        <h1 className="text-3xl md:text-4xl font-black text-slate-900 text-center mb-10 tracking-tight leading-tight">
          Where do you <br className="hidden sm:block" /> stand right now?
        </h1>

        {/* Selection Cards */}
        <div className="space-y-4 mb-auto">
          {/* Beginner */}
          <button 
            onClick={() => setSelected("beginner")}
            className={`w-full flex items-center p-5 rounded-3xl transition-all duration-200 border-2 ${
              selected === "beginner" 
                ? "bg-[#55C602] border-[#55C602] shadow-lg shadow-[#55C602]/20 scale-[1.02]" 
                : "bg-white border-transparent shadow-md hover:border-slate-200"
            }`}
          >
            <div className={`w-12 h-12 rounded-full flex items-center justify-center mr-4 ${selected === "beginner" ? "bg-white/20" : "bg-blue-100"}`}>
              <Droplet className={`w-6 h-6 ${selected === "beginner" ? "text-white" : "text-blue-600"}`} />
            </div>
            <div className="text-left flex-1">
              <h3 className={`font-bold text-lg ${selected === "beginner" ? "text-white" : "text-slate-900"}`}>Beginner</h3>
              <p className={`text-sm font-medium ${selected === "beginner" ? "text-green-100" : "text-slate-500"}`}>{"I'm just starting out."}</p>
            </div>
            {selected === "beginner" && <CheckCircle2 className="w-6 h-6 text-white fill-white/20" />}
          </button>

          {/* Intermediate */}
          <button 
            onClick={() => setSelected("intermediate")}
            className={`w-full flex items-center p-5 rounded-3xl transition-all duration-200 border-2 ${
              selected === "intermediate" 
                ? "bg-[#55C602] border-[#55C602] shadow-lg shadow-[#55C602]/20 scale-[1.02]" 
                : "bg-white border-transparent shadow-md hover:border-slate-200"
            }`}
          >
            <div className={`w-12 h-12 rounded-full flex items-center justify-center mr-4 ${selected === "intermediate" ? "bg-white/20" : "bg-orange-100"}`}>
              <Flame className={`w-6 h-6 ${selected === "intermediate" ? "text-white" : "text-orange-500"}`} />
            </div>
            <div className="text-left flex-1">
              <h3 className={`font-bold text-lg ${selected === "intermediate" ? "text-white" : "text-slate-900"}`}>Intermediate</h3>
              <p className={`text-sm font-medium ${selected === "intermediate" ? "text-green-100" : "text-slate-500"}`}>I know the basics well.</p>
            </div>
            {selected === "intermediate" && <CheckCircle2 className="w-6 h-6 text-white fill-white/20" />}
          </button>

          {/* Advanced */}
          <button 
            onClick={() => setSelected("advanced")}
            className={`w-full flex items-center p-5 rounded-3xl transition-all duration-200 border-2 ${
              selected === "advanced" 
                ? "bg-[#55C602] border-[#55C602] shadow-lg shadow-[#55C602]/20 scale-[1.02]" 
                : "bg-white border-transparent shadow-md hover:border-slate-200"
            }`}
          >
            <div className={`w-12 h-12 rounded-full flex items-center justify-center mr-4 ${selected === "advanced" ? "bg-white/20" : "bg-green-100"}`}>
              <Rocket className={`w-6 h-6 ${selected === "advanced" ? "text-white" : "text-[#2E6B01]"}`} />
            </div>
            <div className="text-left flex-1">
              <h3 className={`font-bold text-lg ${selected === "advanced" ? "text-white" : "text-slate-900"}`}>Advanced</h3>
              <p className={`text-sm font-medium ${selected === "advanced" ? "text-green-100" : "text-slate-500"}`}>{"I'm ready for a challenge."}</p>
            </div>
            {selected === "advanced" && <CheckCircle2 className="w-6 h-6 text-white fill-white/20" />}
          </button>
        </div>

        {/* Bottom Mascot & Continue Button */}
        <div className="mt-12 space-y-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-white rounded-full shadow-sm border border-slate-100 flex items-center justify-center flex-shrink-0">
               <Bot className="w-7 h-7 text-[#55C602]" />
            </div>
            <div className="bg-white px-5 py-3.5 rounded-2xl rounded-bl-none shadow-sm border border-slate-100 w-full relative">
               <span className="text-sm font-bold text-slate-800">This helps me guide you to the right path!</span>
            </div>
          </div>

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