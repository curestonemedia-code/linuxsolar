"use client";

import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section className="relative min-h-screen w-full flex flex-col items-center justify-center snap-start bg-zinc-950 text-white px-8 md:px-24 py-24">
      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <span className="text-xs uppercase tracking-widest text-zinc-500 mb-4 block font-semibold">Contact Us</span>
          <h2 className="text-4xl md:text-6xl font-semibold tracking-tight mb-6">
            Power Your Future Today.
          </h2>
          <p className="text-lg text-zinc-400 mb-10 leading-relaxed max-w-lg">
            Ready to transition to clean, reliable energy? Fill out the form and our solar experts will get back to you with a customized, zero-obligation quote and system design.
          </p>
          
          <div className="space-y-6 text-zinc-300 border-l border-zinc-800 pl-6">
            <div>
              <p className="text-xs font-semibold text-zinc-500 uppercase tracking-widest mb-1">Email</p>
              <p className="text-lg">contact@linuxsolar.com</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-zinc-500 uppercase tracking-widest mb-1">Phone</p>
              <p className="text-lg">+91 98765 43210</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-zinc-500 uppercase tracking-widest mb-1">Headquarters</p>
              <p className="text-lg">Tech Park, Cyber City, Phase 2</p>
            </div>
          </div>
        </motion.div>

        <motion.form 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="flex flex-col gap-6 bg-black p-8 md:p-12 rounded-2xl border border-zinc-900 shadow-2xl"
          onSubmit={(e) => e.preventDefault()}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <input type="text" placeholder="First Name" required className="w-full bg-zinc-900 border border-zinc-800 rounded px-5 py-4 text-white focus:outline-none focus:border-zinc-500 transition-colors placeholder:text-zinc-600" />
            <input type="text" placeholder="Last Name" required className="w-full bg-zinc-900 border border-zinc-800 rounded px-5 py-4 text-white focus:outline-none focus:border-zinc-500 transition-colors placeholder:text-zinc-600" />
          </div>
          <input type="email" placeholder="Email Address" required className="w-full bg-zinc-900 border border-zinc-800 rounded px-5 py-4 text-white focus:outline-none focus:border-zinc-500 transition-colors placeholder:text-zinc-600" />
          <input type="tel" placeholder="Phone Number" required className="w-full bg-zinc-900 border border-zinc-800 rounded px-5 py-4 text-white focus:outline-none focus:border-zinc-500 transition-colors placeholder:text-zinc-600" />
          
          <div className="relative">
            <select required className="w-full bg-zinc-900 border border-zinc-800 rounded px-5 py-4 text-white focus:outline-none focus:border-zinc-500 transition-colors appearance-none text-zinc-400">
              <option value="" disabled selected>System Type</option>
              <option value="residential">Residential Solar</option>
              <option value="commercial">Commercial Solar</option>
              <option value="storage">Energy Storage</option>
            </select>
          </div>

          <button type="submit" className="w-full mt-4 bg-white text-black font-semibold py-4 rounded hover:bg-zinc-200 transition-colors uppercase tracking-widest text-sm">
            Request Quote
          </button>
          <p className="text-center text-xs text-zinc-600 mt-4">By submitting, you agree to our terms of service and privacy policy.</p>
        </motion.form>
      </div>
    </section>
  );
}
