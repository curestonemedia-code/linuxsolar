export default function Subsidy() {
  return (
    <section className="relative h-screen w-full flex flex-col items-center justify-center snap-start bg-black text-white px-8 md:px-24 overflow-hidden">
      {/* Background radial gradient for subtle lighting effect */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-zinc-800/40 via-black to-black z-0"></div>

      <div className="relative z-10 text-center max-w-3xl">
        <span className="text-xs uppercase tracking-widest text-zinc-400 mb-4 block font-semibold">Government Schemes</span>
        <h2 className="text-4xl md:text-6xl font-semibold tracking-tight mb-6 leading-tight">
          Maximize Your Savings
        </h2>
        <p className="text-lg md:text-xl text-zinc-300 mb-12">
          Take full advantage of the PM Surya Ghar Yojana and other state-level subsidies. Our consultancy team guides you through the entire approval process to ensure you get the maximum financial benefit.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-white text-black font-semibold text-sm px-8 py-4 rounded hover:bg-zinc-200 transition-colors duration-300 uppercase tracking-wide">
            Calculate Savings
          </button>
          <button className="bg-transparent border border-zinc-600 text-white font-semibold text-sm px-8 py-4 rounded hover:border-white transition-colors duration-300 uppercase tracking-wide">
            Talk to an Expert
          </button>
        </div>
      </div>
    </section>
  );
}
