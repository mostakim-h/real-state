"use client";

import Image from "next/image";
import { motion } from "framer-motion";

interface TestimonialCardProps {
  name: string;
  role: string;
  text: string;
  image: string;
  active?: boolean;
  onClick?: () => void;
}

export default function TestimonialCard({
  name,
  role,
  text,
  image,
  active = false,
  onClick,
}: TestimonialCardProps) {
  return (
    <motion.div
      onClick={onClick}
      whileHover={{ y: -4 }}
      className={`p-6 rounded-lg cursor-pointer transition-all duration-300 ${
        active
          ? "bg-charcoal border border-gold/30 shadow-lg"
          : "bg-charcoal/50 border border-transparent hover:border-charcoal-lighter"
      }`}
    >
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-full overflow-hidden border border-gold/20">
          <Image
            src={image}
            alt={name}
            width={40}
            height={40}
            className="object-cover w-full h-full"
          />
        </div>
        <div>
          <p className="text-white text-sm font-medium">{name}</p>
          <p className="text-gold text-xs">{role}</p>
        </div>
      </div>
      <p className="text-gray-soft text-sm line-clamp-3 leading-relaxed">
        &ldquo;{text}&rdquo;
      </p>
    </motion.div>
  );
}
