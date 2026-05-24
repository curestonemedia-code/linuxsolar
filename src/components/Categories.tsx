"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

export default function Categories() {
  const [activeTab, setActiveTab] = useState<"product" | "application">("product");

  const data = {
    product: {
      title: "By Product",
      desc: "Explore a diverse portfolio of high-performance solutions to maximise efficiency, output, and sustainability.",
      items: [
        { title: "PV Modules", image: "/features.png" },
        { title: "Inverters", image: "/storage.png" },
        { title: "Solar Kits", image: "/hybrid.png" },
      ]
    },
    application: {
      title: "By Application",
      desc: "Explore the full spectrum of solar power generation. From concept to commissioning, our end-to-end solutions empower you.",
      items: [
        { title: "Ground Mounted Solar", image: "/offgrid.png" },
        { title: "Rooftop Solar", image: "/hero.png" },
        { title: "Floating Solar", image: "/ongrid.png" },
      ]
    }
  };

  const currentData = data[activeTab];

  return (
    <section className="relative min-h-screen w-full flex flex-col items-center justify-center snap-start bg-zinc-950 text-white px-8 md:px-24 py-24">
      
      {/* Tabs */}
      <div className="flex space-x-8 mb-16 border-b border-zinc-800">
        <button 
          onClick={() => setActiveTab("product")}
          className={`pb-4 text-2xl md:text-4xl font-semibold transition-colors duration-300 relative ${activeTab === "product" ? "text-white" : "text-zinc-600 hover:text-zinc-400"}`}
        >
          By Product
          {activeTab === "product" && (
            <motion.div layoutId="underline" className="absolute left-0 right-0 bottom-0 h-1 bg-white" />
          )}
        </button>
        <button 
          onClick={() => setActiveTab("application")}
          className={`pb-4 text-2xl md:text-4xl font-semibold transition-colors duration-300 relative ${activeTab === "application" ? "text-white" : "text-zinc-600 hover:text-zinc-400"}`}
        >
          By Application
          {activeTab === "application" && (
            <motion.div layoutId="underline" className="absolute left-0 right-0 bottom-0 h-1 bg-white" />
          )}
        </button>
      </div>

      <div className="w-full max-w-7xl flex flex-col lg:flex-row gap-16">
        {/* Left Side: Description & CTA */}
        <div className="lg:w-1/3 flex flex-col justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
            >
              <h3 className="text-3xl font-semibold mb-6">{currentData.title}</h3>
              <p className="text-zinc-400 text-lg leading-relaxed mb-10">
                {currentData.desc}
              </p>
              <a href="#products" className="inline-block bg-transparent border border-zinc-500 text-white font-semibold text-sm px-8 py-3 rounded hover:bg-white hover:text-black transition-colors duration-300 uppercase tracking-wide">
                View All {activeTab === 'product' ? 'Products' : 'Solutions'}
              </a>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right Side: Grid of Cards */}
        <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-3 gap-6">
          <AnimatePresence mode="wait">
            {currentData.items.map((item, idx) => (
              <motion.a
                href="/products/on-grid"
                key={`${activeTab}-${idx}`}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="group relative h-[400px] w-full rounded-xl overflow-hidden bg-zinc-900 cursor-pointer block"
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover object-center grayscale-[40%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-500"></div>
                <div className="absolute bottom-0 left-0 w-full p-6">
                  <h4 className="text-xl font-semibold text-white group-hover:-translate-y-2 transition-transform duration-300">
                    {item.title}
                  </h4>
                  <div className="h-1 w-12 bg-white mt-4 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
                </div>
              </motion.a>
            ))}
          </AnimatePresence>
        </div>
      </div>

    </section>
  );
}
