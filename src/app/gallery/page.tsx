import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Image from "next/image";

export default function GalleryPage() {
  const images = [
    { src: "/hero.png", title: "Commercial Rooftop", desc: "100kW Installation" },
    { src: "/features.png", title: "Residential Solar", desc: "10kW Setup" },
    { src: "/storage.png", title: "Energy Storage", desc: "Lithium-ion Bank" },
    { src: "/hybrid.png", title: "Hybrid System", desc: "On/Off Grid Support" },
    { src: "/offgrid.png", title: "Ground Mount", desc: "50kW Solar Farm" },
    { src: "/ongrid.png", title: "Grid-Tied Solar", desc: "Net Metering Enabled" },
  ];

  return (
    <div className="bg-black min-h-screen text-white">
      <Header />
      <main className="pt-32 pb-24 px-8 md:px-24 max-w-7xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-semibold tracking-tight mb-6">Installation Gallery</h1>
        <p className="text-xl text-zinc-400 mb-16 max-w-2xl">
          Explore our extensive portfolio of high-performance solar installations across residential, commercial, and industrial sectors.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {images.map((img, idx) => (
            <div key={idx} className="group relative w-full aspect-square bg-zinc-900 overflow-hidden rounded-xl cursor-pointer">
              <Image 
                src={img.src} 
                alt={img.title} 
                fill 
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover grayscale-[30%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-500"></div>
              <div className="absolute bottom-8 left-8">
                <h3 className="text-2xl font-semibold mb-1">{img.title}</h3>
                <p className="text-zinc-400 text-sm font-semibold tracking-wider uppercase">{img.desc}</p>
                <div className="h-1 w-12 bg-white mt-4 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
              </div>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
