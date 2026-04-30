"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import Container from "@/components/ui/Container";
import GoldButton from "@/components/ui/GoldButton";
import { fadeInUp, fadeInLeft, fadeInRight, staggerContainer } from "@/lib/motion";

export default function ConsultationSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Mock API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({ name: "", email: "", phone: "", message: "" });
      
      // Reset success message after 5 seconds
      setTimeout(() => setIsSubmitted(false), 5000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-background relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-gold/10 to-transparent" />
        <div className="absolute top-0 right-1/4 w-px h-full bg-gradient-to-b from-transparent via-gold/10 to-transparent" />
      </div>

      <Container className="relative z-10">
        {/* CTA Banner */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="relative rounded-2xl overflow-hidden mb-16 p-8 md:p-14 bg-gradient-to-r from-gold/10 via-charcoal to-gold/5 border border-gold/20"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,rgba(201,161,74,0.15),transparent_70%)]" />
          <div className="relative z-10 text-center max-w-2xl mx-auto">
            <h3 className="font-heading text-3xl md:text-4xl lg:text-5xl text-white font-bold mb-4">
              Ready to Find Your <span className="gold-gradient-text">Dream Home?</span>
            </h3>
            <p className="text-gray-soft text-base md:text-lg mb-8 leading-relaxed">
              Schedule a private consultation with one of our luxury real estate experts.
              Let us guide you to your perfect property.
            </p>
            <GoldButton href="#consultation-form" size="lg">
              Book Your Consultation
            </GoldButton>
          </div>
        </motion.div>

        {/* Contact form */}
        <div id="consultation-form">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16"
          >
            {/* Info side */}
            <motion.div variants={fadeInLeft}>
              <SectionHeading
                subtitle="Get in Touch"
                title="Let's Start Your Journey"
                align="left"
              />

              <p className="text-gray-soft leading-relaxed mb-8">
                Whether you&apos;re looking to buy, sell, or simply explore your options in the
                luxury market, our team is ready to provide personalized guidance every step
                of the way.
              </p>

              <div className="space-y-6">
                {[
                  {
                    icon: (
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    ),
                    label: "Visit Us",
                    value: "9876 Luxury Lane, Beverly Hills, CA 90210",
                  },
                  {
                    icon: (
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    ),
                    label: "Email Us",
                    value: "hello@landmarka.com",
                  },
                  {
                    icon: (
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    ),
                    label: "Call Us",
                    value: "+1 (310) 555-0187",
                  },
                ].map((item) => (
                  <div key={item.label} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center text-gold flex-shrink-0">
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-gold text-xs font-medium tracking-wider uppercase mb-1">
                        {item.label}
                      </p>
                      <p className="text-white-muted text-sm">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Form side */}
            <motion.div variants={fadeInRight}>
              <AnimatePresence mode="wait">
                {isSubmitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="bg-charcoal rounded-xl p-8 md:p-12 border border-gold/30 text-center h-full flex flex-col items-center justify-center"
                  >
                    <div className="w-20 h-20 bg-gold/20 rounded-full flex items-center justify-center text-gold mb-6">
                      <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <h3 className="font-heading text-2xl text-white font-bold mb-4">Message Sent Successfully</h3>
                    <p className="text-gray-soft mb-8">Thank you for reaching out. One of our luxury experts will contact you shortly.</p>
                    <GoldButton onClick={() => setIsSubmitted(false)} variant="outline">Send Another Message</GoldButton>
                  </motion.div>
                ) : (
                  <form
                    key="form"
                    onSubmit={handleSubmit}
                    className="bg-charcoal rounded-xl p-6 md:p-8 border border-charcoal-lighter relative overflow-hidden"
                  >
                    {isSubmitting && (
                      <div className="absolute inset-0 bg-charcoal/60 backdrop-blur-sm z-20 flex items-center justify-center">
                        <div className="w-10 h-10 border-4 border-gold border-t-transparent rounded-full animate-spin"></div>
                      </div>
                    )}
                    <div className="space-y-5">
                      <div>
                        <label
                          htmlFor="name"
                          className="block text-xs text-gray-soft tracking-wider uppercase mb-2 font-medium"
                        >
                          Full Name
                        </label>
                        <input
                          id="name"
                          type="text"
                          value={formData.name}
                          onChange={(e) =>
                            setFormData({ ...formData, name: e.target.value })
                          }
                          placeholder="John Doe"
                          className="w-full bg-charcoal-light border border-charcoal-lighter rounded-lg px-4 py-3 text-white text-sm placeholder:text-gray-medium focus:border-gold/50 focus:outline-none transition-colors duration-300"
                          required
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label
                            htmlFor="email"
                            className="block text-xs text-gray-soft tracking-wider uppercase mb-2 font-medium"
                          >
                            Email
                          </label>
                          <input
                            id="email"
                            type="email"
                            value={formData.email}
                            onChange={(e) =>
                              setFormData({ ...formData, email: e.target.value })
                            }
                            placeholder="john@example.com"
                            className="w-full bg-charcoal-light border border-charcoal-lighter rounded-lg px-4 py-3 text-white text-sm placeholder:text-gray-medium focus:border-gold/50 focus:outline-none transition-colors duration-300"
                            required
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="phone"
                            className="block text-xs text-gray-soft tracking-wider uppercase mb-2 font-medium"
                          >
                            Phone
                          </label>
                          <input
                            id="phone"
                            type="tel"
                            value={formData.phone}
                            onChange={(e) =>
                              setFormData({ ...formData, phone: e.target.value })
                            }
                            placeholder="+1 (310) 555-0000"
                            className="w-full bg-charcoal-light border border-charcoal-lighter rounded-lg px-4 py-3 text-white text-sm placeholder:text-gray-medium focus:border-gold/50 focus:outline-none transition-colors duration-300"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="message"
                          className="block text-xs text-gray-soft tracking-wider uppercase mb-2 font-medium"
                        >
                          Message
                        </label>
                        <textarea
                          id="message"
                          value={formData.message}
                          onChange={(e) =>
                            setFormData({ ...formData, message: e.target.value })
                          }
                          placeholder="Tell us about your ideal property..."
                          rows={5}
                          className="w-full bg-charcoal-light border border-charcoal-lighter rounded-lg px-4 py-3 text-white text-sm placeholder:text-gray-medium focus:border-gold/50 focus:outline-none transition-colors duration-300 resize-none"
                          required
                        />
                      </div>

                      <GoldButton type="submit" size="lg" className="w-full" disabled={isSubmitting}>
                        {isSubmitting ? "Sending..." : "Send Message"}
                      </GoldButton>
                    </div>
                  </form>
                )}
              </AnimatePresence>
            </motion.div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
