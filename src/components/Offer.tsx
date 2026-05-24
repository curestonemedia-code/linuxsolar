"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

export default function Offer() {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <>
      {/* The Sticky Strip */}
      <div 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-0 left-0 w-full bg-zinc-900 border-t border-zinc-800 text-white py-3 px-6 z-40 cursor-pointer flex items-center justify-center gap-4 hover:bg-zinc-800 transition-colors shadow-[0_-10px_30px_rgba(0,0,0,0.5)]"
      >
        <span className="animate-pulse w-2 h-2 bg-white rounded-full"></span>
        <span className="font-semibold text-sm tracking-wide uppercase">Summer Offer Going On! Click to view details</span>
        <span className="animate-pulse w-2 h-2 bg-white rounded-full"></span>
      </div>

      {/* The Offer Modal */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.3 }}
              className="relative w-full max-w-3xl bg-zinc-950 border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl flex flex-col md:flex-row"
            >
              <button 
                onClick={() => setIsOpen(false)}
                className="absolute top-4 right-4 z-10 w-8 h-8 flex items-center justify-center bg-black/50 hover:bg-black rounded-full text-white transition-colors"
              >
                ✕
              </button>
              
              <div className="w-full md:w-1/2 h-64 md:h-auto relative">
                <Image 
                  src="/features.png" 
                  alt="Offer Details" 
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-4 left-4">
                  <h4 className="text-white font-bold text-2xl tracking-tight">Linux Solar</h4>
                </div>
              </div>

              <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
                <span className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-3 border border-zinc-700 w-max px-3 py-1 rounded-full">Limited Time</span>
                <h3 className="text-3xl font-semibold text-white mb-4 tracking-tight">0% EMI & Free Smart Monitor</h3>
                <p className="text-zinc-400 text-sm mb-8 leading-relaxed">
                  Upgrade your home to solar today with absolutely zero upfront costs. Get a free smart energy monitor with every new installation to track your savings in real-time.
                </p>
                <div className="flex flex-col gap-3">
                  <button 
                    className="w-full bg-white text-black font-semibold py-3 rounded hover:bg-zinc-200 transition-colors uppercase tracking-wide text-sm"
                    onClick={() => setIsOpen(false)}
                  >
                    Claim Offer Now
                  </button>
                  <button 
                    className="w-full bg-transparent border border-zinc-700 text-white font-semibold py-3 rounded hover:bg-zinc-900 transition-colors uppercase tracking-wide text-sm"
                    onClick={() => setIsOpen(false)}
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
