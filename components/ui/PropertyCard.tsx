"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { fadeInUp } from "@/lib/motion";

interface PropertyCardProps {
  title: string;
  location: string;
  price: string;
  beds: number;
  baths: number;
  sqft: string;
  image: string;
  featured?: boolean;
}

export default function PropertyCard({
  title,
  location,
  price,
  beds,
  baths,
  sqft,
  image,
  featured = false,
}: PropertyCardProps) {
  if (featured) {
    return (
      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="group relative rounded-lg overflow-hidden luxury-shadow col-span-full lg:col-span-2 row-span-2"
      >
        <div className="relative w-full h-[400px] md:h-[500px] lg:h-full lg:min-h-[560px]">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 66vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

          {/* Featured badge */}
          <div className="absolute top-5 left-5 px-4 py-1.5 bg-gold text-background text-xs font-semibold tracking-wider uppercase rounded-sm">
            Featured
          </div>

          {/* Content */}
          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
            <p className="text-gold text-sm font-medium tracking-wider uppercase mb-2">
              {location}
            </p>
            <h3 className="font-heading text-2xl md:text-3xl text-white font-bold mb-3">
              {title}
            </h3>
            <p className="text-3xl md:text-4xl font-bold gold-gradient-text mb-4">
              {price}
            </p>
            <div className="flex items-center gap-6 text-gray-soft text-sm">
              <span className="flex items-center gap-1.5">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
                {beds} Beds
              </span>
              <span className="flex items-center gap-1.5">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14" />
                </svg>
                {baths} Baths
              </span>
              <span className="flex items-center gap-1.5">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                </svg>
                {sqft} sqft
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className="group relative rounded-lg overflow-hidden bg-charcoal luxury-shadow"
    >
      <div className="relative w-full h-56 md:h-64 overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-transparent" />
      </div>
      <div className="p-5">
        <p className="text-gold text-xs font-medium tracking-wider uppercase mb-1.5">
          {location}
        </p>
        <h3 className="font-heading text-lg text-white font-semibold mb-2 group-hover:text-gold transition-colors duration-300">
          {title}
        </h3>
        <p className="text-xl font-bold gold-gradient-text mb-3">{price}</p>
        <div className="flex items-center gap-4 text-gray-soft text-xs border-t border-charcoal-lighter pt-3">
          <span>{beds} Beds</span>
          <span className="w-1 h-1 rounded-full bg-gray-medium" />
          <span>{baths} Baths</span>
          <span className="w-1 h-1 rounded-full bg-gray-medium" />
          <span>{sqft} sqft</span>
        </div>
      </div>
    </motion.div>
  );
}
