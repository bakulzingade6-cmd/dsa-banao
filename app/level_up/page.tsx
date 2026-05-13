"use client";

import { useState } from "react";
import { CheckCircle2, User } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const TIERS = [
  {
    id: "apprentice",
    title: "Apprentice",
    desc: "Perfect for beginners starting their coding adventure.",
    price: "0",
    features: [
      "Basic algorithm challenges",
      "Community forum access",
      "Standard progress tracking"
    ],
    btnText: "Start Free",
    badge: "STARTER"
  },
  {
    id: "architect",
    title: "Architect",
    desc: "For serious learners building complex systems.",
    price: "12",
    features: [
      "Everything in Apprentice",
      "Advanced logic puzzles",
      "AI code reviews",
      "Exclusive Pro Quests"
    ],
    btnText: "Sign Up with Pro",
    badge: "MOST POPULAR"
  },
  {
    id: "consortium",
    title: "Consortium",
    desc: "Team training and enterprise mastery.",
    price: "29",
    subPrice: "per user, billed annually",
    features: [
      "Everything in Architect",
      "Team progress dashboards",
      "Dedicated mentor sessions",
      "SSO & Advanced Security",
      "Custom Learning Paths",
      "API Access & Integrations"
    ],
    btnText: "Contact Sales",
    badge: "ENTERPRISE"
  }
];

export default function LevelUpPage() {
  // Default to the middle card (index 1)
  const [activeCard, setActiveCard] = useState<number>(1);
  const [isYearly, setIsYearly] = useState(false);
  const router = useRouter();

  return (
    <div className="min-h-screen bg-[#F8F9FA] selection:bg-[#55C602] selection:text-white pb-24">
      
      {/* Top Navigation / Logo */}
      <header className="w-full p-6 lg:p-8 flex items-start justify-between">
        <div>
          <Link href="/" className="text-[#2E6B01] text-2xl font-black tracking-tighter">
            AlgoQuest
          </Link>
          <p className="text-slate-500 text-sm font-bold mt-1">Level 12 Apprentice</p>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-[1200px] mx-auto px-6">
        
        {/* Page Headings */}
        <div className="text-center mb-10 md:mb-12">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-800 tracking-tight mb-6">
            Level Up Your Journey
          </h1>
          <p className="text-lg text-slate-500 font-medium max-w-2xl mx-auto">
            Unlock advanced algorithms, personalized coaching, and exclusive quests. Choose the path that accelerates your learning.
          </p>
        </div>

        {/* Pricing Toggle */}
        <div className="flex justify-center mb-12 md:mb-16">
          <div className="bg-slate-200/60 p-1.5 rounded-full inline-flex items-center">
            <button 
              onClick={() => setIsYearly(false)}
              className={`px-6 py-2.5 rounded-full font-bold text-sm transition-all duration-300 ${!isYearly ? 'bg-white shadow-sm text-slate-800' : 'text-slate-500 hover:text-slate-700'}`}
            >
              Monthly
            </button>
            <button 
              onClick={() => setIsYearly(true)}
              className={`px-6 py-2.5 rounded-full font-bold text-sm transition-all duration-300 flex items-center gap-2 ${isYearly ? 'bg-white shadow-sm text-slate-800' : 'text-slate-500 hover:text-slate-700'}`}
            >
              Yearly
              <span className="bg-[#6EED48] text-slate-900 text-[10px] px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                Save 20%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div 
          className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch"
          // Revert to middle card when mouse leaves the entire grid area
          onMouseLeave={() => setActiveCard(1)}
        >
          {TIERS.map((tier, index) => {
            const isActive = activeCard === index;
            
            return (
              <div 
                key={tier.id}
                onMouseEnter={() => setActiveCard(index)}
                className={`relative rounded-[32px] flex flex-col transition-all duration-300 ease-out cursor-pointer ${
                  isActive 
                    ? 'bg-[#111827] text-white scale-105 shadow-[0_20px_50px_rgba(0,0,0,0.3)] z-10 border border-[#111827]' 
                    : 'bg-white text-slate-900 scale-100 shadow-xl shadow-slate-200/50 border border-slate-100 z-0'
                }`}
              >
                {/* Dynamic Top Badge Strip (Slides in on active) */}
                <div className={`w-full flex items-center justify-center text-[11px] font-black uppercase tracking-widest transition-all duration-300 rounded-t-[30px] overflow-hidden ${
                  isActive ? 'bg-[#6EED48] text-[#111827] h-10 opacity-100' : 'h-0 opacity-0'
                }`}>
                  {tier.badge}
                </div>

                {/* Card Content Wrapper */}
                <div className="p-8 md:p-10 flex-1 flex flex-col">
                  
                  <h3 className="text-3xl font-bold mb-2">{tier.title}</h3>
                  <p className={`text-sm font-medium h-12 ${isActive ? 'text-slate-400' : 'text-slate-500'}`}>
                    {tier.desc}
                  </p>

                  <div className="my-8">
                    <div className="flex items-baseline gap-1">
                      <span className="text-5xl font-black">${tier.price}</span>
                      <span className={`text-lg font-medium ${isActive ? 'text-slate-400' : 'text-slate-500'}`}>/ mo</span>
                    </div>
                    {tier.subPrice && (
                      <p className={`text-xs mt-2 font-medium ${isActive ? 'text-slate-400' : 'text-slate-500'}`}>
                        {tier.subPrice}
                      </p>
                    )}
                  </div>

                  <ul className="space-y-4 mb-10 flex-1">
                    {tier.features.map((feat, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <CheckCircle2 className={`w-5 h-5 flex-shrink-0 transition-colors ${isActive ? 'text-[#6EED48]' : 'text-slate-300'}`} />
                        <span className={`text-sm font-medium ${isActive ? 'text-slate-200' : 'text-slate-600'}`}>
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* Call to Action Button */}
                  <button 
                    onClick={() => {
                      if (tier.id === "apprentice") {
                        router.push('/home');
                      }
                      // You can add logic for the other tiers later!
                    }}
                    className={`w-full py-4 rounded-2xl font-bold transition-all duration-200 ${
                      isActive 
                        ? 'bg-[#2E6B01] hover:bg-[#245201] text-white shadow-lg shadow-[#2E6B01]/30' 
                        : 'bg-transparent text-[#2E6B01] border-2 border-slate-100 hover:border-[#2E6B01] hover:bg-green-50'
                    }`}
                  >
                    {tier.btnText}
                  </button>

                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Social Proof Badge */}
        <div className="mt-16 flex justify-center">
          <div className="bg-white border border-slate-200 rounded-full py-2.5 px-6 inline-flex flex-col sm:flex-row items-center gap-4 shadow-sm">
            <div className="flex -space-x-3">
               <div className="w-10 h-10 rounded-full bg-slate-800 border-2 border-white flex items-center justify-center z-30 overflow-hidden"><User className="w-5 h-5 text-white/80" /></div>
               <div className="w-10 h-10 rounded-full bg-slate-600 border-2 border-white flex items-center justify-center z-20 overflow-hidden"><User className="w-5 h-5 text-white/80" /></div>
               <div className="w-10 h-10 rounded-full bg-slate-200 border-2 border-white flex items-center justify-center z-10 overflow-hidden text-xs font-black text-slate-600">+</div>
            </div>
            <p className="text-sm font-medium text-slate-600 text-center">
              Join <span className="font-bold text-slate-800">50,000+ Architects</span> mastering algorithms today.
            </p>
          </div>
        </div>

      </main>
    </div>
  );
}