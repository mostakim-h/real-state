"use client";

import { motion } from "framer-motion";
import { fadeInUp } from "@/lib/motion";

interface ServiceCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export default function ServiceCard({ title, description, icon }: ServiceCardProps) {
  return (
    <motion.div
      variants={fadeInUp}
      whileHover={{
        y: -8,
        boxShadow: "0 25px 50px rgba(0,0,0,0.4), 0 0 40px rgba(201,161,74,0.1)",
      }}
      className="group relative bg-charcoal rounded-lg p-8 md:p-10 border border-charcoal-lighter hover:border-gold/30 transition-colors duration-500 overflow-hidden"
    >
      {/* Glow effect on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-gold/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <div className="relative z-10">
        <div className="w-16 h-16 rounded-lg bg-gold/10 flex items-center justify-center text-gold mb-6 group-hover:bg-gold/20 transition-colors duration-300">
          {icon}
        </div>

        <h3 className="font-heading text-xl md:text-2xl text-white font-semibold mb-4 group-hover:text-gold transition-colors duration-300">
          {title}
        </h3>

        <p className="text-gray-soft leading-relaxed text-sm md:text-base">
          {description}
        </p>

        <div className="mt-6 flex items-center gap-2 text-gold text-sm font-medium opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
          Learn More
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </div>
      </div>
    </motion.div>
  );
}
