"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { stats } from "@/lib/data";
import Container from "@/components/ui/Container";
import { fadeInUp, staggerContainer } from "@/lib/motion";

function AnimatedCounter({ value, suffix = "" }: { value: string; suffix?: string }) {
  const numericPart = value.replace(/[^0-9]/g, "");
  const target = parseInt(numericPart, 10);
  const isNumeric = !isNaN(target);

  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  const [displayed, setDisplayed] = useState(isNumeric ? "0" : value);

  useEffect(() => {
    if (!isInView || !isNumeric) return;

    const prefix = value.match(/^[^0-9]*/)?.[0] || "";
    const postfix = value.match(/[^0-9]*$/)?.[0] || "";
    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      current = Math.min(Math.round(increment * step), target);
      setDisplayed(`${prefix}${current.toLocaleString()}${postfix}`);
      if (step >= steps) clearInterval(timer);
    }, duration / steps);

    return () => clearInterval(timer);
  }, [isInView, value, isNumeric, target]);

  return <span ref={ref}>{displayed}{suffix}</span>;
}

const iconMap: Record<string, React.ReactNode> = {
  trophy: (
    <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 4h2a2 2 0 012 2v1a4 4 0 01-4 4m-6-7H6a2 2 0 00-2 2v1a4 4 0 004 4m0 0h4m-4 0v5a2 2 0 002 2h0a2 2 0 002-2v-5m0 0h4M7 20h10" />
    </svg>
  ),
  home: (
    <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
    </svg>
  ),
  chart: (
    <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
    </svg>
  ),
  star: (
    <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
    </svg>
  ),
};

export default function StatsSection() {
  return (
    <section className="py-16 md:py-20 bg-charcoal relative overflow-hidden">
      {/* Decorative lines */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

      <Container>
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              variants={fadeInUp}
              className="text-center group relative"
            >
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full border border-gold/30 text-gold mb-4 group-hover:bg-gold/10 transition-colors duration-300">
                {iconMap[stat.icon]}
              </div>
              <p className="text-3xl md:text-4xl lg:text-5xl font-bold text-white font-heading mb-2">
                <AnimatedCounter value={stat.value} />
              </p>
              <p className="text-gray-soft text-xs md:text-sm tracking-wider uppercase">
                {stat.label}
              </p>
              {index < stats.length - 1 && (
                <div className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 w-px h-16 bg-gold/10" />
              )}
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
