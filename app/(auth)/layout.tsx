import "../globals.css";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#F8F9FA] relative overflow-hidden flex items-center justify-center selection:bg-[#55C602] selection:text-white">
      {/* Soft Green Glow (Top Left) */}
      <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] bg-[#55C602]/20 rounded-full blur-[120px] pointer-events-none"></div>
      
      {/* Soft Blue Glow (Bottom Right) */}
      <div className="absolute -bottom-[20%] -right-[10%] w-[50%] h-[50%] bg-[#005A82]/10 rounded-full blur-[120px] pointer-events-none"></div>

      <main className="relative z-10 w-full">{children}</main>
    </div>
  );
}