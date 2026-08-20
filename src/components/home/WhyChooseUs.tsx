import React from 'react';
import { motion } from 'framer-motion';
import { Gem, Shield, Truck, Award } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';

const features = [
  {
    icon: Gem,
    title: 'Certified Gemstones',
    description: 'Every gemstone comes with an independent certification of authenticity and quality grading.',
  },
  {
    icon: Shield,
    title: 'Lifetime Warranty',
    description: 'All precious metal pieces are backed by our comprehensive lifetime warranty and care program.',
  },
  {
    icon: Truck,
    title: 'Complimentary Shipping',
    description: 'Free insured worldwide shipping on orders over $500, with discreet luxury packaging.',
  },
  {
    icon: Award,
    title: 'Master Craftsmanship',
    description: 'Each piece is handcrafted by artisans with decades of experience in fine jewellery making.',
  },
];

const WhyChooseUs: React.FC = () => {
  return (
    <section className="py-20 md:py-32 bg-cream/30">
      <div className="container-main">
        <SectionHeading
          title="Why Style Oriented Material"
          subtitle="The pillars of excellence that define every piece we create."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center group"
              >
                <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-gold/10 flex items-center justify-center
                               group-hover:bg-gold/20 transition-colors duration-300">
                  <Icon size={28} className="text-gold" />
                </div>
                <h3 className="font-heading text-h4 font-semibold text-rich-black mb-3">
                  {feature.title}
                </h3>
                <p className="font-body text-caption text-rich-black/60 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
