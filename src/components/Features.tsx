import Image from "next/image";

export default function Features() {
  return (
    <section className="relative h-screen w-full flex flex-col md:flex-row items-center justify-between snap-start bg-black text-white">
      {/* Text Content */}
      <div className="flex-1 flex flex-col justify-center px-12 md:px-24 py-16 h-1/2 md:h-full z-10">
        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-8">
          Design That Blends In
        </h2>
        
        <div className="space-y-8 max-w-md">
          <div>
            <h3 className="font-semibold text-lg mb-2">Concealed Edge</h3>
            <p className="text-sm text-gray-400">
              A custom-designed edge trim seamlessly blends the solar panels into your roofline, removing the bulky, disjointed look of traditional solar.
            </p>
          </div>
          <div className="w-12 h-[1px] bg-gray-800"></div>
          <div>
            <h3 className="font-semibold text-lg mb-2">No Visible Hardware</h3>
            <p className="text-sm text-gray-400">
              Panels are installed close to your roof with a specialized mounting system that hides all racking and wires from view.
            </p>
          </div>
          <div className="w-12 h-[1px] bg-gray-800"></div>
          <div>
            <h3 className="font-semibold text-lg mb-2">All-Black Aesthetic</h3>
            <p className="text-sm text-gray-400">
              Monocrystalline silicon panels with black backsheets and black frames provide a sleek, uniform appearance that elevates your home's curb appeal.
            </p>
          </div>
        </div>
      </div>

      {/* Image Content */}
      <div className="flex-1 relative w-full h-1/2 md:h-full z-0">
        <Image
          src="/features.png"
          alt="Close up of black solar panels"
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover object-center"
        />
        {/* Gradient fade to blend image with black background on desktop */}
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-black to-transparent hidden md:block"></div>
        {/* Gradient fade to blend image with black background on mobile */}
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black to-transparent md:hidden"></div>
      </div>
    </section>
  );
}
