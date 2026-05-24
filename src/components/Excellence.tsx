"use client";

import { motion } from "framer-motion";

export default function Excellence() {
  const stats = [
    { value: "22.3 GW", label: "Module Manufacturing Capacity" },
    { value: "5.4 GW", label: "Solar Cell Manufacturing" },
    { value: "24+", label: "Countries Supplied" },
    { value: "35+", label: "Years of Leadership" }
  ];

  return (
    <section className="relative min-h-screen w-full flex flex-col items-center justify-center snap-start bg-black text-white px-8 md:px-24 py-24">
      {/* Background styling to fit Tesla theme */}
      <div className="absolute inset-0 z-0 opacity-20">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-zinc-900 to-black"></div>
      </div>

      <div className="relative z-10 w-full max-w-6xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-16">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="lg:w-1/2"
        >
          <span className="text-xs uppercase tracking-widest text-zinc-500 mb-4 block font-semibold">Manufacturing Excellence</span>
          <h2 className="text-4xl md:text-6xl font-semibold tracking-tight mb-6">
            Accelerating Global Energy Transition
          </h2>
          <p className="text-lg text-zinc-400 mb-6 leading-relaxed">
            Innovation is the cornerstone of our clean energy leadership, driving our pursuit of more innovative, efficient technologies for a sustainable future. With world-class manufacturing facilities and automated production lines, we deliver high-performance solar modules, inverters & energy storage systems.
          </p>
          <p className="text-lg text-zinc-400 mb-10 leading-relaxed">
            We lead with performance & innovation by enhancing light intake using High Transmission Anti-Reflective Front Glass (HTAR) coated glass and advanced cellular architecture to reflect light that would otherwise be lost.
          </p>
          <button className="bg-white text-black font-semibold text-sm px-8 py-3 rounded hover:bg-zinc-200 transition-colors duration-300 uppercase tracking-wide">
            Explore Technology
          </button>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="lg:w-1/2 grid grid-cols-2 gap-8"
        >
          {stats.map((stat, idx) => (
            <div key={idx} className="flex flex-col border-l border-zinc-700 pl-6 py-2">
              <span className="text-4xl md:text-5xl font-light text-white mb-2">{stat.value}</span>
              <span className="text-sm font-semibold text-zinc-500 uppercase tracking-wider">{stat.label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
