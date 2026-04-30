"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import Container from "@/components/ui/Container";
import BlogCard from "@/components/ui/BlogCard";
import { blogPosts } from "@/lib/data";
import { staggerContainer } from "@/lib/motion";

export default function BlogSection() {
  return (
    <section id="blog" className="py-20 md:py-28 bg-charcoal">
      <Container>
        <SectionHeading
          subtitle="Our Blog"
          title="Insights & Inspiration"
          description="Stay informed with the latest trends, market analysis, and expert perspectives from the world of luxury real estate."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {blogPosts.map((post) => (
            <BlogCard
              key={post.id}
              title={post.title}
              excerpt={post.excerpt}
              date={post.date}
              category={post.category}
              image={post.image}
              readTime={post.readTime}
            />
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
