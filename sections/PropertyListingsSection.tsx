"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import Container from "@/components/ui/Container";
import PropertyCard from "@/components/ui/PropertyCard";
import GoldButton from "@/components/ui/GoldButton";
import { properties } from "@/lib/data";
import { staggerContainer } from "@/lib/motion";

export default function PropertyListingsSection() {
  const featured = properties.find((p) => p.featured);
  const regular = properties.filter((p) => !p.featured);

  return (
    <section id="properties" className="py-20 md:py-28 bg-charcoal">
      <Container>
        <SectionHeading
          subtitle="Featured Properties"
          title="Exceptional Residences Await"
          description="Each property in our portfolio has been carefully selected for its architectural distinction, prime location, and investment potential."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {/* Featured property takes 2 columns and 2 rows on large screens */}
          {featured && (
            <PropertyCard
              key={featured.id}
              title={featured.title}
              location={featured.location}
              price={featured.price}
              beds={featured.beds}
              baths={featured.baths}
              sqft={featured.sqft}
              image={featured.image}
              featured
            />
          )}

          {/* Regular property cards */}
          {regular.map((property) => (
            <PropertyCard
              key={property.id}
              title={property.title}
              location={property.location}
              price={property.price}
              beds={property.beds}
              baths={property.baths}
              sqft={property.sqft}
              image={property.image}
            />
          ))}
        </motion.div>

        <div className="text-center mt-12">
          <GoldButton href="#" variant="outline" size="lg">
            View All Properties
          </GoldButton>
        </div>
      </Container>
    </section>
  );
}
