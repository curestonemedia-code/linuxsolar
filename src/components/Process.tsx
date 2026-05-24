"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Process() {
  const steps = [
    { num: "01", title: "Consultation", desc: "Our engineers evaluate your roof and energy needs to design a custom solar system." },
    { num: "02", title: "Design", desc: "We handle all the paperwork, permits, and subsidy applications on your behalf." },
    { num: "03", title: "Installation", desc: "Our certified technicians install your low-profile solar system usually in a single day." },
    { num: "04", title: "Power On", desc: "Once approved, turn on your system and start generating your own clean energy immediately." }
  ];

  return (
    <section className="relative h-screen w-full flex flex-col lg:flex-row items-center justify-between snap-start bg-zinc-900 text-white">
      {/* Left Content */}
      <div className="flex-1 flex flex-col justify-center px-8 md:px-16 lg:px-24 py-16 h-full z-10 w-full lg:w-1/2">
        <h2 className="text-4xl md:text-5xl font-semibold tracking-tight mb-4">Seamless Process</h2>
        <p className="text-gray-400 mb-12 max-w-xl text-lg">
          From your first virtual consultation to flipping the switch, we handle everything. Transitioning to sustainable energy has never been easier.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-10">
          {steps.map((step, idx) => (
            <div key={idx} className="flex flex-col border-t border-zinc-700 pt-4">
              <span className="text-sm font-semibold text-zinc-500 mb-2">{step.num}</span>
              <h3 className="text-xl font-semibold text-white mb-2">{step.title}</h3>
              <p className="text-sm text-zinc-400 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Right Image Content */}
      <div className="flex-1 relative w-full h-1/2 lg:h-full lg:w-1/2 z-0 hidden lg:block">
        <Image
          src="/process.png"
          alt="Solar Installation Process"
          fill
          sizes="50vw"
          className="object-cover object-center"
        />
        {/* Subtle gradient to blend image edge */}
        <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-zinc-900 to-transparent"></div>
      </div>
    </section>
  );
}
