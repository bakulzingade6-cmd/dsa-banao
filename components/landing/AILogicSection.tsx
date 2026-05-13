"use client";

import { Sparkles, Bot } from "lucide-react";
import Lottie from "lottie-react";
// Import your new Lottie animation
import workAnimation from "@/assets/Technology_isometric_ai_robot_brain.json";

export default function AILogicSection() {
  return (
    <section className="w-full bg-[#F8F9FA] py-20 px-6 lg:px-12">
      <div className="max-w-[1400px] mx-auto flex flex-col lg:flex-row items-center justify-between gap-16 lg:gap-20">
        
        {/* Left Column: Text & Smart Tutor Box */}
        <div className="flex-1 w-full space-y-8">
          
          {/* Top Badge */}
          <div className="flex items-center gap-3">
            <div className="bg-[#6EED48] p-3 rounded-full shadow-sm flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-green-950" />
            </div>
            <div className="bg-white border border-[#55C602]/30 px-5 py-2.5 rounded-full shadow-sm">
              <span className="text-[#55C602] font-bold text-sm tracking-wide">
                AI Logic Engine
              </span>
            </div>
          </div>

          {/* Heading & Paragraph */}
          <div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-800 tracking-tight leading-[1.1] mb-6">
              Turn logic into code.
            </h2>
            <p className="text-lg md:text-xl text-slate-600 leading-relaxed max-w-lg font-medium">
              {"Generate code from pseudocode and understand how solutions are built with our AI logic engine. It doesn't just give you the answer; it explains the "}
            </p>
          </div>

          {/* Smart Tutor Activated Box */}
          <div className="bg-[#F4FBF1] rounded-[32px] p-8 border-2 border-[#55C602] shadow-xl shadow-[#55C602]/10 max-w-xl">
            <div className="flex items-center gap-3 mb-4">
              <Bot className="w-6 h-6 text-[#55C602]" strokeWidth={2.5} />
              <h3 className="font-black text-[#55C602] text-lg">Smart Tutor Activated</h3>
            </div>
            <p className="text-slate-800 font-medium leading-relaxed italic text-base md:text-lg">
              {"I see you're using a Nested Loop. Have you considered using a Hash Map to reduce complexity from O(n²) to O(n)?"}
            </p>
          </div>

        </div>

        {/* Right Column: Code Window with Lottie Animation */}
        <div className="flex-1 w-full flex justify-center lg:justify-end">
          {/* Mac-style Dark Editor Window */}
          <div className="w-full max-w-2xl bg-[#2D2D2D] rounded-[32px] shadow-2xl shadow-slate-900/20 overflow-hidden border-4 border-[#3a3a3a]">
            
            {/* Window Controls (Red, Yellow, Green dots) */}
            <div className="px-6 py-5 flex items-center gap-2 border-b border-white/5">
              <div className="w-3.5 h-3.5 rounded-full bg-[#FF5F56]"></div>
              <div className="w-3.5 h-3.5 rounded-full bg-[#FFBD2E]"></div>
              <div className="w-3.5 h-3.5 rounded-full bg-[#27C93F]"></div>
            </div>

            {/* Lottie Container */}
            <div className="p-8 flex items-center justify-center min-h-[300px] md:min-h-[400px]">
              <div className="w-full h-full max-w-md relative z-10">
                <Lottie 
                  animationData={workAnimation} 
                  loop={true} 
                  className="w-full h-full drop-shadow-2xl"
                />
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}