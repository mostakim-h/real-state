"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import Container from "@/components/ui/Container";
import GoldButton from "@/components/ui/GoldButton";
import { fadeInLeft, fadeInRight, staggerContainer } from "@/lib/motion";

export default function AboutSection() {
  return (
    <section id="about" className="py-20 md:py-28 bg-background">
      <Container>
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center"
        >
          {/* Image side */}
          <motion.div variants={fadeInLeft} className="relative">
            <div className="relative w-full aspect-[3/4] max-w-md mx-auto lg:mx-0 rounded-lg overflow-hidden shadow-2xl">
              <Image
                src="/images/agent.png"
                alt="Expert real estate agent"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
            </div>
            {/* Decorative gold frame */}
            <div className="absolute -bottom-4 -right-4 w-full h-full border-2 border-gold/20 rounded-lg max-w-md mx-auto lg:mx-0 hidden md:block" />

            {/* Experience badge */}
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              transition={{ delay: 0.5, type: "spring" }}
              viewport={{ once: true }}
              className="absolute -bottom-6 right-0 lg:-right-6 bg-gold text-background px-6 py-4 rounded-lg shadow-2xl z-10"
            >
              <p className="text-3xl font-bold font-heading">10+</p>
              <p className="text-xs font-medium tracking-wider uppercase">Years Excellence</p>
            </motion.div>
          </motion.div>

          {/* Text side */}
          <motion.div variants={fadeInRight}>
            <SectionHeading
              subtitle="About Us"
              title="Redefining Luxury Real Estate"
              align="left"
            />

            <p className="text-gray-soft leading-relaxed mb-6 text-base md:text-lg">
              At Landmarka, we believe that exceptional living begins with extraordinary
              spaces. With over a decade of experience in the premium real estate market,
              we have built a reputation for connecting visionary buyers with architectural
              masterpieces that transcend the ordinary.
            </p>

            <p className="text-gray-soft leading-relaxed mb-8">
              Our team of elite agents combines deep market knowledge with a refined
              understanding of luxury lifestyle, ensuring each client receives a bespoke
              experience tailored to their unique aspirations.
            </p>

            {/* Key highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {[
                "Exclusive Off-Market Listings",
                "White-Glove Concierge Service",
                "Global Network Access",
                "Architectural Expertise",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-gold rounded-full flex-shrink-0" />
                  <span className="text-white-muted text-sm">{item}</span>
                </div>
              ))}
            </div>

            <GoldButton href="#contact">Learn More About Us</GoldButton>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
