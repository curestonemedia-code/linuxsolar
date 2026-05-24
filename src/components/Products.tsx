"use client";

import Link from "next/link";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { motion } from "framer-motion";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const products = [
  {
    title: "On-Grid System",
    slug: "on-grid",
    description: "Seamlessly connect to the grid to offset your energy bill and power your home efficiently.",
    image: "/ongrid.png",
  },
  {
    title: "Off-Grid System",
    slug: "off-grid",
    description: "Achieve complete energy independence with a robust solar and battery solution for remote locations.",
    image: "/offgrid.png",
  },
  {
    title: "Hybrid System",
    slug: "hybrid",
    description: "The best of both worlds. Stay connected while storing backup power for outages and nighttime use.",
    image: "/hybrid.png",
  },
];

export default function Products() {
  return (
    <section id="products" className="relative h-screen w-full flex flex-col items-center justify-center snap-start bg-black text-white overflow-hidden">
      <div className="absolute top-24 z-10 text-center px-4 w-full">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-semibold tracking-tight mb-4"
        >
          Solar Solutions
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-gray-400 max-w-2xl mx-auto"
        >
          Explore our range of systems tailored for your energy needs.
        </motion.p>
      </div>

      <div className="w-full h-full pt-48 pb-24 px-8 md:px-24">
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={30}
          slidesPerView={1}
          navigation
          pagination={{ clickable: true }}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          loop={true}
          preventClicks={false}
          preventClicksPropagation={false}
          className="w-full h-full rounded-2xl overflow-hidden"
        >
          {products.map((product, index) => (
            <SwiperSlide key={index}>
              <Link href={`/products/${product.slug}`} className="block relative w-full h-full group cursor-pointer">
                <div className="absolute inset-0 z-0">
                  <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    sizes="100vw"
                    className="object-cover object-center grayscale-[20%] group-hover:grayscale-0 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
                </div>
                <div className="absolute inset-0 flex items-end justify-center pb-16 z-10 text-center px-4">
                  <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                  >
                    <h3 className="text-3xl font-semibold mb-2 group-hover:text-white transition-colors">{product.title}</h3>
                    <p className="text-gray-300 max-w-lg mx-auto mb-6">{product.description}</p>
                    <span className="inline-block bg-white text-black font-semibold text-sm px-8 py-3 rounded group-hover:bg-gray-200 transition-colors duration-300 uppercase tracking-wide">
                      Explore {product.title.split(' ')[0]}
                    </span>
                  </motion.div>
                </div>
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
      
      {/* Global override for swiper theme to match minimalist look */}
      <style jsx global>{`
        .swiper-button-next, .swiper-button-prev {
          color: white !important;
        }
        .swiper-pagination-bullet {
          background: white !important;
        }
      `}</style>
    </section>
  );
}
