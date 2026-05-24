"use client";

import { motion } from "framer-motion";

export default function Videos() {
  const videoIds = [
    "0vJcFwQTZpA",
    "1OqETDjhxSU",
    "2IuV_2gz91k"
  ];

  return (
    <section className="relative min-h-screen w-full flex flex-col items-center justify-center snap-start bg-zinc-900 text-white px-8 md:px-24 py-24">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-semibold tracking-tight mb-4">See It In Action</h2>
        <p className="text-gray-400 max-w-2xl mx-auto text-lg">
          Watch our latest installations, product unboxings, and detailed walkthroughs of how we power modern homes.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-[1400px]">
        {videoIds.map((id, idx) => (
          <div key={idx} className="relative w-full aspect-video rounded-xl overflow-hidden shadow-2xl border border-zinc-800 bg-black group">
            <iframe
              src={`https://www.youtube.com/embed/${id}?modestbranding=1&rel=0`}
              title={`Linux Solar Video ${idx + 1}`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 w-full h-full grayscale-[30%] group-hover:grayscale-0 transition-all duration-500"
            ></iframe>
          </div>
        ))}
      </div>
      
      <div className="mt-16 text-center">
        <a 
          href="https://www.youtube.com/@LinuxSolar" 
          target="_blank" 
          rel="noopener noreferrer"
          className="inline-block bg-transparent border border-white text-white font-semibold text-sm px-8 py-3 rounded hover:bg-white hover:text-black transition-colors duration-300 uppercase tracking-wide"
        >
          View More on YouTube
        </a>
      </div>
    </section>
  );
}
