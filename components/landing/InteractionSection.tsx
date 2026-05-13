export default function InteractionSection() {
  return (
    // Increased padding from py-24 to py-32 and md:py-48 for massive top/bottom gaps
    <section className="w-full bg-[#F8F9FA] py-32 md:py-48 px-6 lg:px-12 flex flex-col items-center justify-center text-center">
      <div className="max-w-4xl mx-auto space-y-6 md:space-y-8">
        {/* Main Heading */}
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-800 tracking-tight">
          No passive learning. Only interaction.
        </h2>
        
        {/* Subheading with highlighted text */}
        <p className="text-lg md:text-xl lg:text-2xl text-slate-500 leading-relaxed max-w-3xl mx-auto font-medium">
          Every concept is a challenge to overcome. By{" "}
          <span className="text-[#55C602] font-bold">
            physically manipulating data
          </span>
          , you build muscle memory for algorithms that standard video courses simply can&apos;t match.
        </p>
      </div>
    </section>
  );
}