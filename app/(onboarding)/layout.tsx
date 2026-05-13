import "../globals.css";

export default function OnboardingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#F8F9FA] flex flex-col items-center selection:bg-[#55C602] selection:text-white">
      <main className="w-full max-w-2xl flex-1 flex flex-col">{children}</main>
    </div>
  );
}