"use client";

import { Bot, Timer, Lock } from "lucide-react";
import Lottie from "lottie-react";
// Import your Lottie JSON file here
import computerAnimation from "@/assets/Programming_Computer.json"; 

export default function TimedMissionsSection() {
  return (
    <section className="w-full bg-[#F8F9FA] py-20 px-6 lg:px-12">
      <div className="max-w-[1400px] mx-auto flex flex-col lg:flex-row items-center gap-16">
        
        {/* Left Column: Text & Mission Cards */}
        <div className="flex-1 w-full space-y-8">
          
          {/* Bot & Speech Bubble */}
          <div className="flex items-center gap-4">
            <div className="bg-white p-3 rounded-full shadow-sm border border-slate-100">
              <Bot className="w-6 h-6 text-[#55C602]" />
            </div>
            <div className="bg-white px-5 py-2.5 rounded-full shadow-sm border border-slate-100 relative">
              <span className="text-[#55C602]">
  {"This is where it gets fun."}
</span>
              {/* Little triangle tail for the speech bubble */}
              <div className="absolute top-1/2 -left-2 -translate-y-1/2 border-t-[6px] border-t-transparent border-r-[8px] border-r-white border-b-[6px] border-b-transparent"></div>
            </div>
          </div>

          {/* Headings */}
          <div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight mb-6">
              Master timed missions.
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed max-w-lg">
              Beat the clock to earn massive XP bonuses. Our daily missions push your optimization skills to the limit under pressure.
            </p>
          </div>

          {/* Mission Cards */}
          <div className="space-y-4 pt-4 max-w-lg">
            
            {/* Active Mission Card */}
            <div className="bg-white rounded-2xl p-5 flex items-center justify-between shadow-lg shadow-slate-200/50 border-l-[6px] border-[#55C602]">
              <div className="flex items-center gap-4">
                <Timer className="w-5 h-5 text-[#55C602]" />
                <span className="font-bold text-slate-800">Mission Alpha: LinkedList Sprint</span>
              </div>
              <span className="font-black text-[#55C602]">+500 XP</span>
            </div>

            {/* Locked Mission Card */}
            <div className="bg-slate-100/70 rounded-2xl p-5 flex items-center justify-between border border-slate-200">
              <div className="flex items-center gap-4">
                <Lock className="w-5 h-5 text-slate-400" />
                <span className="font-bold text-slate-400">Mission Beta: Graph Conquest</span>
              </div>
              <span className="font-bold text-slate-400 text-xs tracking-widest uppercase">Unlocks at LV 15</span>
            </div>

          </div>
        </div>

        {/* Right Column: Lottie Animation */}
        <div className="flex-1 w-full flex justify-center lg:justify-end">
          {/* A sleek dark container to make the animation pop, matching the image's code-editor vibe */}
          <div className="w-full max-w-xl aspect-[4/3] bg-slate-900 rounded-[32px] shadow-2xl shadow-green-900/10 flex items-center justify-center p-8 border-4 border-slate-800 overflow-hidden relative">
            
            {/* Subtle green glow behind the animation */}
            <div className="absolute inset-0 bg-[#55C602]/5 blur-[100px] rounded-full"></div>
            
            {/* The Lottie Player */}
            <div className="w-full h-full relative z-10">
              <Lottie 
                animationData={computerAnimation} 
                loop={true} 
                className="w-full h-full"
              />
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}   