"use client";

import { useState } from "react";
import { ArrowLeft, Gift, UserPlus, ChevronRight, Rocket, Bot } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

export default function Step7Page() {
  const router = useRouter();
  const [referralCode, setReferralCode] = useState("");

  const handleFinishSetup = () => {
    // This is the true end of the onboarding flow! 
    // Here you would save everything to your database and send them to the app.
    // router.push('/dashboard');
    router.push('/all_set');
    console.log("Onboarding 100% Complete! Referral Code:", referralCode);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="flex-1 flex flex-col p-6 pt-8 md:pt-12 min-h-screen relative overflow-hidden"
    >
      
      {/* Top Right Green Background Glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#55C602]/15 blur-[120px] rounded-full pointer-events-none -z-10 translate-x-1/3 -translate-y-1/3"></div>

      {/* Top Header: Back Button & Progress Bar */}
      <div className="flex items-center gap-4 mb-8 relative z-10 w-full max-w-2xl mx-auto">
        <Link href="/step_6" className="p-2 bg-white rounded-full shadow-sm border border-slate-100 hover:bg-slate-50 transition-colors">
          <ArrowLeft className="w-5 h-5 text-slate-600" />
        </Link>
        
        <div className="flex-1 space-y-1.5">
          <span className="text-[10px] font-black text-slate-500 tracking-widest uppercase">
            Step 7 of 7
          </span>
          <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden">
            {/* 7/7th width progress (100%) */}
            <div className="w-full h-full bg-[#55C602] rounded-full"></div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col max-w-md mx-auto w-full relative z-10">
        
        {/* Mascot Visual */}
        <div className="flex justify-center mb-6">
          <div className="relative">
             {/* Circular glow effect behind mascot */}
            <div className="absolute inset-0 bg-[#55C602]/30 blur-2xl rounded-full scale-125"></div>
            <div className="w-24 h-24 bg-slate-900 rounded-full flex items-center justify-center relative z-10 border-4 border-white shadow-xl">
              <Bot className="w-12 h-12 text-[#55C602]" />
            </div>
          </div>
        </div>

        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight mb-2">
            Join your squad
          </h1>
          <p className="text-slate-500 font-medium text-sm md:text-base px-4">
            Enter a referral code or connect with friends.
          </p>
        </div>

        {/* Action Cards */}
        <div className="space-y-4 mb-auto">
          
          {/* Referral Code Card */}
          <div className="bg-white p-6 rounded-[32px] shadow-sm border border-slate-100 relative overflow-hidden">
            {/* Subtle soft orange glow inside the card top-right */}
            <div className="absolute -top-12 -right-12 w-40 h-40 bg-orange-100 blur-3xl rounded-full pointer-events-none"></div>
            
            <label className="block text-xs font-black text-slate-800 tracking-widest uppercase mb-3 relative z-10">
              Have a code?
            </label>
            
            <div className="relative z-10">
              <Gift className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-600" />
              <input 
                type="text" 
                value={referralCode}
                onChange={(e) => setReferralCode(e.target.value)}
                placeholder="Referral Code (optional)" 
                className="w-full bg-slate-200/60 border-none pl-12 pr-4 py-4 rounded-2xl text-slate-800 placeholder:text-slate-500 font-bold focus:ring-2 focus:ring-[#55C602]/50 outline-none transition-all"
              />
            </div>
          </div>

          {/* Find Contacts Card */}
          <button className="w-full bg-slate-50/50 hover:bg-slate-100 p-4 rounded-[32px] shadow-sm border border-slate-200 flex items-center transition-colors group">
            <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center mr-4 flex-shrink-0">
              <UserPlus className="w-6 h-6 text-blue-500" />
            </div>
            <div className="text-left flex-1">
              <h3 className="font-bold text-slate-900 text-base">Find Contacts</h3>
              <p className="text-xs font-medium text-slate-500 mt-0.5">{"See who's already learning"}</p>
            </div>
            <ChevronRight className="w-5 h-5 text-slate-400 group-hover:translate-x-1 transition-transform" />
          </button>

        </div>

        {/* Bottom Finish Setup Button */}
        <div className="mt-12 pb-8 pt-4">
          <button 
            onClick={handleFinishSetup}
            className="w-full flex items-center justify-center gap-2 bg-[#2E6B01] hover:bg-[#245201] text-white font-bold py-4 rounded-2xl transition-colors shadow-lg shadow-[#2E6B01]/20 active:scale-[0.98]"
          >
            Finish Setup <Rocket className="w-5 h-5" />
          </button>
        </div>

      </div>
    </motion.div>
  );
}