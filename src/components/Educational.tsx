"use client";

import { motion } from "framer-motion";

export default function Educational() {
  const videoIds = [
    {
      id: "7kaQst0hURU",
      title: "How Solar Panels Actually Work",
      desc: "Deep dive into the science of photovoltaics."
    },
    {
      id: "9e7lGOM2sVo",
      title: "Maximize Your Solar Subsidy",
      desc: "Step-by-step guide to claiming your PM Surya Ghar benefits."
    }
  ];

  return (
    <section className="relative min-h-screen w-full flex flex-col items-center justify-center snap-start bg-black text-white px-8 md:px-24 py-24">
      <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-black to-black z-0"></div>

      <div className="relative z-10 w-full max-w-7xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16 border-l-4 border-white pl-6"
        >
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight mb-4">Learn With Us</h2>
          <p className="text-zinc-400 text-lg max-w-2xl">
            We believe an informed customer is our best customer. Watch our in-depth educational series on YouTube to understand everything from the basics of solar energy to complex battery storage systems.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {videoIds.map((video, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              viewport={{ once: true }}
              className="group flex flex-col"
            >
              <div className="relative w-full aspect-video rounded-xl overflow-hidden shadow-2xl border border-zinc-800 bg-zinc-900 mb-6">
                <iframe
                  src={`https://www.youtube.com/embed/${video.id}?modestbranding=1&rel=0`}
                  title={video.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="absolute inset-0 w-full h-full grayscale-[20%] group-hover:grayscale-0 transition-all duration-500"
                ></iframe>
              </div>
              <h3 className="text-2xl font-semibold mb-2 group-hover:text-gray-300 transition-colors">{video.title}</h3>
              <p className="text-zinc-400">{video.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
