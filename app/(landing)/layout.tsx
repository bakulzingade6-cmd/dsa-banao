import Navbar from "@/components/landing/Navbar";

export default function LandingLayout({ children }: { children: React.ReactNode }) {
  return (
    // 🚀 FIX: Removed overflow-hidden so the sticky navbar can work
    <div className="min-h-screen bg-[#F8F9FA] flex flex-col">
      <Navbar />
      <main className="flex-grow">{children}</main>
    </div>
  );
}