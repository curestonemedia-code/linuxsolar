import Image from "next/image";

export default function Storage() {
  return (
    <section className="relative h-screen w-full flex flex-col items-center justify-between snap-start overflow-hidden bg-gray-100">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/storage.png"
          alt="Home Energy Storage System"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center mt-32 text-center px-4">
        <h2 className="text-4xl md:text-5xl font-semibold text-gray-900 tracking-tight mb-2">
          Energy Storage
        </h2>
        <p className="text-sm md:text-base text-gray-800 tracking-wide max-w-lg mx-auto bg-white/40 px-4 py-1 rounded backdrop-blur-sm">
          Store your solar energy for when you need it most.
        </p>
      </div>

      {/* CTA Buttons */}
      <div className="relative z-10 flex flex-col sm:flex-row gap-4 mb-24 px-4 w-full max-w-xl justify-center">
        <button className="flex-1 bg-black text-white font-semibold text-sm px-8 py-3 rounded hover:bg-black/80 transition-colors duration-300 uppercase tracking-wide">
          Order Now
        </button>
        <button className="flex-1 bg-white/60 backdrop-blur-md border border-black/20 text-black font-semibold text-sm px-8 py-3 rounded hover:bg-white/90 transition-colors duration-300 uppercase tracking-wide">
          Learn More
        </button>
      </div>
    </section>
  );
}
