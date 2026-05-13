// app/signup/page.tsx
"use client";

import { useState } from "react";
import { useAuthViewModel } from "@/hooks/useAuthViewModel";
import { Loader2, Mail, Lock, User as UserIcon, ArrowRight, Zap } from "lucide-react";
import Link from "next/link";

export default function SignupPage() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  
  // Bring in the ViewModel
  const { register, isLoading, error } = useAuthViewModel();

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    // Trigger the ViewModel logic
register({ userName: username, email, password });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F8F9FA] p-6 selection:bg-[#55C602] selection:text-white">
      
      {/* Background Decorative Glows */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#55C602]/10 blur-[120px] rounded-full pointer-events-none -z-10 translate-x-[20%] translate-y-[-20%]"></div>
      
      <div className="w-full max-w-md">
        
        {/* Header Area */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white rounded-[1.5rem] mb-6 shadow-sm border border-slate-100">
            <Zap className="w-10 h-10 text-[#55C602] fill-[#55C602]" />
          </div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight mb-2">
            Start Your <span className="text-[#2E6B01]">Quest</span>
          </h1>
          <p className="text-slate-500 font-medium">
            Create an account to master algorithms and climb the ranks.
          </p>
        </div>

        {/* Signup Form */}
        <form onSubmit={handleSignup} className="bg-white p-8 rounded-[32px] shadow-lg shadow-slate-200/50 border border-slate-100">
          
          {/* Error Message Display */}
          {error && (
            <div className="bg-red-50 border border-red-100 text-red-600 p-4 rounded-2xl text-sm font-bold mb-6 flex items-start gap-3">
              <div className="w-5 h-5 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0 mt-0.5">!</div>
              <p>{error}</p>
            </div>
          )}

          <div className="space-y-5 mb-8">
            
            {/* Username Field */}
            <div className="relative">
              <label className="block text-[11px] font-black text-slate-500 tracking-widest uppercase mb-2 ml-1">
                Username
              </label>
              <div className="relative">
                <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input 
                  type="text" 
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="e.g. CodeWizard99" 
                  required
                  className="w-full bg-slate-50/50 border border-slate-200 pl-12 pr-4 py-4 rounded-2xl text-slate-800 placeholder:text-slate-400 font-bold focus:ring-2 focus:ring-[#55C602]/50 focus:border-[#55C602] outline-none transition-all"
                />
              </div>
            </div>

            {/* Email Field */}
            <div className="relative">
              <label className="block text-[11px] font-black text-slate-500 tracking-widest uppercase mb-2 ml-1">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@example.com" 
                  required
                  className="w-full bg-slate-50/50 border border-slate-200 pl-12 pr-4 py-4 rounded-2xl text-slate-800 placeholder:text-slate-400 font-bold focus:ring-2 focus:ring-[#55C602]/50 focus:border-[#55C602] outline-none transition-all"
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="relative">
              <label className="block text-[11px] font-black text-slate-500 tracking-widest uppercase mb-2 ml-1">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••" 
                  required
                  minLength={6}
                  className="w-full bg-slate-50/50 border border-slate-200 pl-12 pr-4 py-4 rounded-2xl text-slate-800 placeholder:text-slate-400 font-bold focus:ring-2 focus:ring-[#55C602]/50 focus:border-[#55C602] outline-none transition-all"
                />
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <button 
            type="submit" 
            disabled={isLoading}
            className="w-full flex items-center justify-center gap-2 bg-[#111827] hover:bg-slate-800 text-white font-bold py-4 rounded-2xl transition-colors shadow-lg shadow-slate-900/20 active:scale-[0.98] disabled:opacity-70 disabled:active:scale-100"
          >
            {isLoading ? (
              <Loader2 className="w-5 h-5 animate-spin text-white/80" />
            ) : (
              <>
                Create Account <ArrowRight className="w-5 h-5" />
              </>
            )}
          </button>
        </form>

        {/* Login Link */}
        <p className="text-center mt-8 text-sm font-medium text-slate-500">
          Already a member?{" "}
          <Link href="/login" className="font-bold text-[#2E6B01] hover:text-[#55C602] transition-colors">
            Log in here
          </Link>
        </p>

      </div>
    </div>
  );
}