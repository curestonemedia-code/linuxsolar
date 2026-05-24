"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/autoplay";
import "swiper/css/effect-fade";
import Image from "next/image";
import { motion } from "framer-motion";

export default function Gallery() {
  const images = [
    { src: "/hero.png", title: "Commercial Rooftop" },
    { src: "/features.png", title: "Residential Solar" },
    { src: "/storage.png", title: "Energy Storage Systems" },
    { src: "/hybrid.png", title: "Hybrid Setup" },
    { src: "/offgrid.png", title: "Ground Mount Array" }
  ];

  return (
    <section className="relative min-h-screen w-full flex flex-col justify-center snap-start bg-black text-white overflow-hidden">
      <div className="absolute top-12 left-8 md:left-24 z-10">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <span className="text-xs uppercase tracking-widest text-zinc-500 mb-2 block font-semibold">Gallery</span>
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight mb-6">Project Showcase</h2>
          <a href="/gallery" className="inline-block border border-zinc-600 text-white font-semibold text-sm px-6 py-2 rounded hover:bg-white hover:text-black transition-colors duration-300 uppercase tracking-wide">
            View Full Gallery
          </a>
        </motion.div>
      </div>

      <div className="w-full h-[60vh] md:h-[70vh] mt-24">
        <Swiper
          modules={[Autoplay]}
          spaceBetween={30}
          slidesPerView={1.2}
          centeredSlides={true}
          loop={true}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          breakpoints={{
            640: {
              slidesPerView: 1.5,
            },
            1024: {
              slidesPerView: 2.5,
            }
          }}
          className="w-full h-full"
        >
          {images.map((img, idx) => (
            <SwiperSlide key={idx} className="h-full">
              <div className="relative w-full h-full rounded-2xl overflow-hidden group">
                <Image
                  src={img.src}
                  alt={img.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover grayscale-[40%] group-hover:grayscale-0 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-100 group-hover:opacity-60 transition-opacity duration-500"></div>
                <div className="absolute bottom-8 left-8">
                  <h3 className="text-2xl font-semibold tracking-tight">{img.title}</h3>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
