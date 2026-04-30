"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import Container from "@/components/ui/Container";
import { awards } from "@/lib/data";
import { fadeInUp, fadeInLeft, staggerContainer } from "@/lib/motion";

export default function AwardsSection() {
  return (
    <section className="py-20 md:py-28 bg-charcoal relative overflow-hidden">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Trophy visual */}
          <motion.div
            variants={fadeInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="relative flex items-center justify-center lg:order-2"
          >
            <div className="relative">
              {/* Glowing background circles */}
              <div className="w-64 h-64 md:w-80 md:h-80 rounded-full bg-gradient-to-br from-gold/10 to-gold/5 flex items-center justify-center animate-pulse">
                <div className="w-48 h-48 md:w-60 md:h-60 rounded-full bg-gradient-to-br from-gold/15 to-transparent flex items-center justify-center">
                  {/* Trophy icon */}
                  <svg
                    className="w-28 h-28 md:w-36 md:h-36 text-gold drop-shadow-[0_0_15px_rgba(201,161,74,0.5)]"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={0.8}
                      d="M16 4h2a2 2 0 012 2v1a4 4 0 01-4 4m-6-7H6a2 2 0 00-2 2v1a4 4 0 004 4m0 0h4m-4 0v5a2 2 0 002 2h0a2 2 0 002-2v-5m0 0h4M7 20h10"
                    />
                  </svg>
                </div>
              </div>

              {/* Floating particles */}
              <motion.div
                animate={{ y: [0, -15, 0], opacity: [0.3, 0.6, 0.3] }}
                transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                className="absolute top-4 right-8 w-3 h-3 bg-gold/40 rounded-full blur-[1px]"
              />
              <motion.div
                animate={{ y: [0, 10, 0], opacity: [0.2, 0.5, 0.2] }}
                transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut", delay: 0.5 }}
                className="absolute bottom-8 left-4 w-2 h-2 bg-gold/30 rounded-full blur-[1px]"
              />
              <motion.div
                animate={{ y: [0, -8, 0], opacity: [0.4, 0.7, 0.4] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", delay: 1 }}
                className="absolute top-1/2 -left-2 w-4 h-4 bg-gold/20 rounded-full blur-[1px]"
              />
            </div>
          </motion.div>

          {/* Awards table */}
          <div className="lg:order-1">
            <SectionHeading
              subtitle="Recognition"
              title="Awards & Achievements"
              description="Our commitment to excellence has been recognized by the industry's most prestigious organizations worldwide."
              align="left"
            />

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="mt-8 border-t border-gold/10"
            >
              {awards.map((award) => (
                <motion.div
                  key={award.title}
                  variants={fadeInUp}
                  className="group flex flex-col sm:flex-row sm:items-center justify-between py-6 border-b border-gold/10 hover:bg-white/[0.02] transition-colors duration-300 px-2"
                >
                  <div className="flex items-center gap-6 mb-2 sm:mb-0">
                    <span className="text-gold font-bold font-heading text-xl opacity-60 group-hover:opacity-100 transition-opacity">
                      {award.year}
                    </span>
                    <div>
                      <h4 className="text-white font-semibold text-lg group-hover:text-gold transition-colors">
                        {award.title}
                      </h4>
                      <p className="text-gray-soft text-sm">{award.organization}</p>
                    </div>
                  </div>
                  <div className="hidden sm:block">
                    <svg className="w-5 h-5 text-gold opacity-0 group-hover:opacity-100 translate-x-[-10px] group-hover:translate-x-0 transition-all" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  );
}
