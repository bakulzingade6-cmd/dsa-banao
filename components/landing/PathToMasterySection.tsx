import { BookOpen, Box, Code2, Swords } from "lucide-react";

const features = [
  {
    title: "Understand faster with play",
    description: "Bite-sized modules designed like game levels. Learn Big O as you unlock new worlds.",
    icon: BookOpen,
    iconBg: "bg-[#6EED48]", // Vibrant green
    iconColor: "text-green-950",
    borderColor: "border-b-[#B7F498]", // Muted light green border
  },
  {
    title: "See algorithms come alive",
    description: "Step through code visually. Watch memory change as your algorithm executes in real-time.",
    icon: Box,
    iconBg: "bg-[#9DCEFF]", // Sky blue
    iconColor: "text-blue-950",
    borderColor: "border-b-[#A1C5DB]", // Muted blue border
  },
  {
    title: "Solve real world problems",
    description: "Apply concepts to production-grade challenges in our tactile, gamified IDE environment.",
    icon: Code2,
    iconBg: "bg-[#FF9B1A]", // Vibrant orange
    iconColor: "text-orange-950",
    borderColor: "border-b-[#DECDAC]", // Muted tan border
  },
  {
    title: "Compete and track progress",
    description: "Join the Arena. Battle other engineers and watch your global rank climb with every win.",
    icon: Swords,
    iconBg: "bg-[#FC5C3C]", // Vibrant coral/red
    iconColor: "text-red-950",
    borderColor: "border-b-[#E5B1A5]", // Muted coral border
  }
];

export default function PathToMasterySection() {
  return (
    <section className="w-full bg-[#F8F9FA] py-20 px-6 lg:px-12">
      <div className="max-w-[1400px] mx-auto">
        {/* Section Heading */}
        <h2 className="text-4xl md:text-5xl font-black text-slate-800 text-center mb-16 tracking-tight">
          The Path to Mastery
        </h2>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className={`bg-white rounded-3xl p-8 shadow-xl shadow-slate-200/40 border-b-[10px] ${feature.borderColor} flex flex-col h-full transition-transform hover:-translate-y-1 duration-300`}
            >
              {/* Icon Container */}
              <div className={`w-14 h-14 rounded-full flex items-center justify-center mb-8 ${feature.iconBg}`}>
                <feature.icon className={`w-6 h-6 ${feature.iconColor}`} strokeWidth={2.5} />
              </div>

              {/* Text Content */}
              <h3 className="text-xl font-bold text-slate-900 mb-4 leading-snug">
                {feature.title}
              </h3>
              <p className="text-slate-600 leading-relaxed font-medium">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}