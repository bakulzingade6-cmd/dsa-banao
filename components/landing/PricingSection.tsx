import { Check, BadgeCheck } from "lucide-react";
import Link from "next/link";

export default function PricingSection() {
  return (
    <section className="w-full bg-[#F8F9FA] py-24 px-6 lg:px-12">
      <div className="max-w-[1200px] mx-auto">
        
        {/* Section Headings */}
        <div className="text-center mb-16 md:mb-24">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-800 tracking-tight mb-6">
            Pick Your Power-Up
          </h2>
          <p className="text-lg md:text-xl text-slate-500 font-medium max-w-2xl mx-auto">
            Unlock more challenges, deeper insights, and faster growth.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-8 items-center">
          
          {/* Card 1: Explorer */}
          <div className="bg-[#FAFAFA] border-2 border-slate-200 rounded-[40px] p-8 md:p-10 flex flex-col h-full lg:h-[90%]">
            <h3 className="text-2xl font-bold text-slate-800 mb-4">Explorer</h3>
            <div className="flex items-baseline gap-2 mb-10">
              <span className="text-5xl font-black text-slate-800">$0</span>
              <span className="text-slate-500 font-medium">/ forever</span>
            </div>
            
            <ul className="space-y-4 mb-auto">
              <li className="flex items-center gap-3">
                <Check className="w-5 h-5 text-[#55C602]" strokeWidth={3} />
                <span className="text-slate-700 font-medium">Basic Mission access</span>
              </li>
              <li className="flex items-center gap-3">
                <Check className="w-5 h-5 text-[#55C602]" strokeWidth={3} />
                <span className="text-slate-700 font-medium">Public Arena</span>
              </li>
            </ul>

            <button className="w-full mt-10 bg-transparent border-2 border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-800 py-3.5 rounded-full font-bold transition-all">
              Start Free
            </button>
          </div>

          {/* Card 2: Champion (Highlighted) */}
          <div className="bg-white border-4 border-[#55C602] rounded-[40px] p-8 md:p-10 flex flex-col h-full relative shadow-2xl shadow-[#55C602]/10 md:-translate-y-4 z-10">
            {/* BEST VALUE Badge */}
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#55C602] text-white px-4 py-1.5 rounded-full text-xs font-black tracking-widest uppercase">
              Best Value
            </div>

            <h3 className="text-3xl font-black text-[#55C602] mb-4">Champion</h3>
            <div className="flex items-baseline gap-2 mb-10">
              <span className="text-6xl font-black text-slate-800">$12</span>
              <span className="text-slate-500 font-medium text-lg">/ mo</span>
            </div>
            
            <ul className="space-y-5 mb-auto">
              <li className="flex items-center gap-3">
                <BadgeCheck className="w-6 h-6 text-[#55C602]" strokeWidth={2.5} />
                <span className="text-slate-800 font-bold text-lg">AI Smart Tutor</span>
              </li>
              <li className="flex items-center gap-3">
                <BadgeCheck className="w-6 h-6 text-[#55C602]" strokeWidth={2.5} />
                <span className="text-slate-800 font-bold text-lg">All Visualizers</span>
              </li>
              <li className="flex items-center gap-3">
                <BadgeCheck className="w-6 h-6 text-[#55C602]" strokeWidth={2.5} />
                <span className="text-slate-800 font-bold text-lg">Ad-free Battles</span>
              </li>
            </ul>

            <button className="w-full mt-10 bg-[#55C602] hover:bg-[#45a002] text-white py-4 rounded-full font-bold text-lg transition-all shadow-lg shadow-[#55C602]/30">
              Get Champion
            </button>
          </div>

          {/* Card 3: Guild */}
          <div className="bg-[#FAFAFA] border-2 border-slate-200 rounded-[40px] p-8 md:p-10 flex flex-col h-full lg:h-[90%]">
            <h3 className="text-2xl font-bold text-slate-800 mb-4">Guild</h3>
            <div className="flex items-baseline gap-2 mb-10">
              <span className="text-5xl font-black text-slate-800">$49</span>
              <span className="text-slate-500 font-medium">/ mo</span>
            </div>
            
            <ul className="space-y-4 mb-auto">
              <li className="flex items-center gap-3">
                <Check className="w-5 h-5 text-[#B9770E]" strokeWidth={3} />
                <span className="text-slate-700 font-medium">Team Analytics</span>
              </li>
              <li className="flex items-center gap-3">
                <Check className="w-5 h-5 text-[#B9770E]" strokeWidth={3} />
                <span className="text-slate-700 font-medium">Custom Arenas</span>
              </li>
            </ul>

            <button className="w-full mt-10 bg-transparent border-2 border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-800 py-3.5 rounded-full font-bold transition-all">
              Create Guild
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}