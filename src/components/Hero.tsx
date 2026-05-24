import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative h-screen w-full flex flex-col items-center justify-between snap-start overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero.png"
          alt="Solar Panels on Modern Home"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        {/* Subtle overlay for text readability */}
        <div className="absolute inset-0 bg-black/20"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center mt-32 text-center px-4">
        <h1 className="text-5xl md:text-6xl font-semibold text-white tracking-tight mb-2 shadow-sm drop-shadow-lg">
          Solar Panels
        </h1>
        <p className="text-sm md:text-base text-white/90 tracking-wide drop-shadow-md">
          Schedule a Virtual Consultation
        </p>
      </div>

      {/* CTA Buttons */}
      <div className="relative z-10 flex flex-col sm:flex-row gap-4 mb-24 px-4 w-full max-w-xl justify-center">
        <button className="flex-1 bg-white/90 backdrop-blur-md text-black font-semibold text-sm px-8 py-3 rounded hover:bg-white transition-colors duration-300 uppercase tracking-wide">
          Order Now
        </button>
        <button className="flex-1 bg-black/60 backdrop-blur-md border border-white/20 text-white font-semibold text-sm px-8 py-3 rounded hover:bg-black/80 transition-colors duration-300 uppercase tracking-wide">
          Learn More
        </button>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 z-10 animate-bounce">
        <span className="material-symbols-outlined text-white text-3xl opacity-80">expand_more</span>
      </div>
    </section>
  );
}
