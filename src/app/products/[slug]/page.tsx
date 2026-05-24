import { notFound } from "next/navigation";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Contact from "@/components/Contact";

// We duplicate the product data here or you could export it from a shared file.
const products = [
  {
    title: "On-Grid System",
    slug: "on-grid",
    description: "Seamlessly connect to the grid to offset your energy bill and power your home efficiently.",
    image: "/ongrid.png",
    details: "An on-grid solar system connects directly to your local utility grid. When your panels produce more power than you need, the excess is sent back to the grid, earning you credits. When you need more power than your panels are generating (like at night), you draw from the grid. This is the most cost-effective way to transition to solar.",
    specs: [
      { label: "Capacity Range", value: "3kW - 100kW+" },
      { label: "Grid Synchronization", value: "Net Metering Supported" },
      { label: "Battery Included", value: "No (Direct to Grid)" },
      { label: "Panel Warranty", value: "25-Year Linear Performance" }
    ]
  },
  {
    title: "Off-Grid System",
    slug: "off-grid",
    description: "Achieve complete energy independence with a robust solar and battery solution for remote locations.",
    image: "/offgrid.png",
    details: "Perfect for remote cabins or homes without utility access, an off-grid system generates all the power you need and stores it in high-capacity batteries. You are completely independent from the power company. These systems require careful sizing of both panels and batteries to ensure year-round power availability.",
    specs: [
      { label: "Capacity Range", value: "5kW - 50kW" },
      { label: "Storage Capacity", value: "Customizable Lithium-ion Banks" },
      { label: "Grid Connection", value: "Completely Independent" },
      { label: "Inverter Warranty", value: "10-Year Standard" }
    ]
  },
  {
    title: "Hybrid System",
    slug: "hybrid",
    description: "The best of both worlds. Stay connected while storing backup power for outages and nighttime use.",
    image: "/hybrid.png",
    details: "A hybrid system combines the reliability of grid connection with the security of battery storage. You can use your stored energy at night, sell excess back to the grid during the day, and most importantly, keep your essential appliances running seamlessly during a power outage.",
    specs: [
      { label: "Capacity Range", value: "5kW - 50kW" },
      { label: "Storage Included", value: "Yes (Backup Support)" },
      { label: "Grid Synchronization", value: "Smart Export & Import" },
      { label: "System Warranty", value: "10-Year Comprehensive" }
    ]
  },
];

export function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}

export default async function ProductPage(props: { params: Promise<{ slug: string }> }) {
  const params = await props.params;
  const product = products.find((p) => p.slug === params.slug);

  if (!product) {
    notFound();
  }

  return (
    <div className="bg-black text-white min-h-screen flex flex-col">
      <Header />
      
      {/* Product Hero */}
      <section className="relative w-full h-[60vh] flex items-end pb-16 px-8 md:px-24 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src={product.image}
            alt={product.title}
            fill
            sizes="100vw"
            priority
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/60"></div>
        </div>
        
        <div className="relative z-10 max-w-3xl">
          <span className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-4 block">Product Series</span>
          <h1 className="text-5xl md:text-7xl font-semibold tracking-tight mb-6">{product.title}</h1>
          <p className="text-xl text-zinc-300 mb-8">{product.description}</p>
          <a href="#order" className="inline-block bg-white text-black font-semibold text-sm px-8 py-3 rounded hover:bg-zinc-200 transition-colors duration-300 uppercase tracking-wide">
            Order Now
          </a>
        </div>
      </section>

      {/* Product Details & Specs */}
      <section className="py-24 px-8 md:px-24 flex-grow max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div>
          <h2 className="text-3xl font-semibold mb-6 tracking-tight">System Architecture</h2>
          <p className="text-lg text-zinc-400 leading-relaxed mb-12">
            {product.details}
          </p>
        </div>
        
        <div className="bg-zinc-950 border border-zinc-900 rounded-2xl p-8 md:p-12">
          <h3 className="text-2xl font-semibold mb-8 border-b border-zinc-800 pb-4">Technical Specifications</h3>
          <ul className="flex flex-col gap-6">
            {product.specs.map((spec, idx) => (
              <li key={idx} className="flex flex-col md:flex-row md:justify-between md:items-center">
                <span className="text-zinc-500 font-semibold tracking-wide uppercase text-sm mb-1 md:mb-0">{spec.label}</span>
                <span className="text-white text-lg">{spec.value}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Order / Contact Section */}
      <div id="order" className="border-t border-zinc-900">
        <Contact />
      </div>

      <Footer />
    </div>
  );
}
