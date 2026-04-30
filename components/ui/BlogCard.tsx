"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { fadeInUp } from "@/lib/motion";

interface BlogCardProps {
  title: string;
  excerpt: string;
  date: string;
  category: string;
  image: string;
  readTime: string;
}

export default function BlogCard({
  title,
  excerpt,
  date,
  category,
  image,
  readTime,
}: BlogCardProps) {
  return (
    <motion.article
      variants={fadeInUp}
      whileHover={{ y: -6 }}
      className="group bg-charcoal-light rounded-lg overflow-hidden border border-charcoal-lighter hover:border-gold/20 transition-colors duration-500 cursor-pointer"
    >
      {/* Image */}
      <div className="relative w-full h-52 overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-light to-transparent opacity-60" />

        {/* Category badge */}
        <div className="absolute top-4 left-4 px-3 py-1 bg-gold/90 text-background text-[10px] font-semibold tracking-wider uppercase rounded-sm">
          {category}
        </div>
      </div>

      {/* Content */}
      <div className="p-5 md:p-6">
        <div className="flex items-center gap-3 text-gray-medium text-xs mb-3">
          <span>{date}</span>
          <span className="w-1 h-1 rounded-full bg-gray-medium" />
          <span>{readTime}</span>
        </div>

        <h3 className="font-heading text-lg text-white font-semibold mb-3 group-hover:text-gold transition-colors duration-300 line-clamp-2">
          {title}
        </h3>

        <p className="text-gray-soft text-sm leading-relaxed line-clamp-2 mb-4">
          {excerpt}
        </p>

        <div className="flex items-center gap-2 text-gold text-sm font-medium group-hover:gap-3 transition-all duration-300">
          Read Article
          <svg
            className="w-4 h-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M17 8l4 4m0 0l-4 4m4-4H3"
            />
          </svg>
        </div>
      </div>
    </motion.article>
  );
}
