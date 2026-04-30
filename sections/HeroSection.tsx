"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import GoldButton from "@/components/ui/GoldButton";
import Container from "@/components/ui/Container";
import { fadeInUp, fadeInLeft, staggerContainer } from "@/lib/motion";

export default function HeroSection() {
  return (
    <section id="home" className="relative w-full h-screen min-h-[700px] flex items-center">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero.png"
          alt="Luxury modern villa at dusk"
          fill
          className="object-cover"
          sizes="100vw"
          priority
        />
        {/* Multi-layer gradient overlays for depth */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
      </div>

      {/* Content */}
      <Container className="relative z-10 w-full">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          <motion.span
            variants={fadeInUp}
            className="inline-block text-gold text-xs md:text-sm font-medium tracking-[0.3em] uppercase mb-6"
          >
            Premium Real Estate Services
          </motion.span>

          <motion.h1
            variants={fadeInLeft}
            className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-white leading-[1.05] mb-6 max-w-4xl"
          >
            Unlock the Art
            <br />
            <span className="italic">of</span>{" "}
            <span className="gold-gradient-text">Luxury</span>
            <br />
            Living
          </motion.h1>

          <motion.p
            variants={fadeInUp}
            className="text-gray-soft text-base md:text-lg lg:text-xl max-w-xl mb-8 leading-relaxed"
          >
            Discover extraordinary properties curated for the most discerning
            clientele. Where architectural excellence meets unparalleled lifestyle.
          </motion.p>

          <motion.div variants={fadeInUp} className="flex flex-wrap gap-4">
            <GoldButton href="#properties" size="lg">
              Explore Properties
            </GoldButton>
            <GoldButton href="#contact" variant="outline" size="lg">
              Schedule a Tour
            </GoldButton>
          </motion.div>
        </motion.div>
      </Container>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-gray-soft text-[10px] tracking-[0.3em] uppercase">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
          className="w-[1px] h-8 bg-gradient-to-b from-gold to-transparent"
        />
      </motion.div>
    </section>
  );
}
