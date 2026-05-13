import Link from "next/link";
import { Menu } from "lucide-react"; 

export default function Navbar() {
  return (
    // 🚀 FIX: Added sticky top-0, z-50, and a backdrop blur
    <header className="w-full bg-white/90 backdrop-blur-md py-5 px-6 lg:px-12 flex items-center justify-between shadow-sm border-b border-slate-200/50 sticky top-0 z-50">
      
      {/* Logo */}
      <Link href="/" className="text-[#55C602] text-2xl md:text-3xl font-black tracking-tighter">
        AlgoQuest
      </Link>

      {/* Desktop Links */}
      <nav className="hidden lg:flex items-center gap-8">
        <Link href="/missions" className="text-slate-700 font-bold hover:text-[#55C602] transition-colors text-sm">Missions</Link>
        <Link href="/social" className="text-slate-700 font-bold hover:text-[#55C602] transition-colors text-sm">Social</Link>
        <Link href="/pricing" className="text-slate-700 font-bold hover:text-[#55C602] transition-colors text-sm">Pricing</Link>
        <Link href="/visualizer" className="text-slate-700 font-bold hover:text-[#55C602] transition-colors text-sm">Visualizer</Link>
        <Link href="/tutor" className="text-slate-700 font-bold hover:text-[#55C602] transition-colors text-sm">AI Tutor</Link>
        <Link href="/community" className="text-slate-700 font-bold hover:text-[#55C602] transition-colors text-sm">Community</Link>
      </nav>

      {/* Desktop Auth Actions */}
      <div className="hidden lg:flex items-center gap-6">
        <Link href="/login" className="text-slate-700 font-bold hover:text-[#55C602] transition-colors text-sm">
          Login
        </Link>
        <Link 
          href="/signup" 
          className="bg-[#55C602] hover:bg-[#45a002] text-white px-7 py-3 rounded-full font-bold text-sm transition-all shadow-lg shadow-[#55C602]/20"
        >
          Get Started
        </Link>
      </div>

      {/* Mobile Menu Icon */}
      <button className="lg:hidden text-slate-900 p-2">
        <Menu className="w-7 h-7" />
      </button>
    </header>
  );
}