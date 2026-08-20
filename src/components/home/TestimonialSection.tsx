import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import { testimonials } from '../../data/testimonials';

const TestimonialSection: React.FC = () => {
  return (
    <section className="py-20 md:py-32 bg-ivory">
      <div className="container-main">
        <SectionHeading
          title="What Our Clients Say"
          subtitle="Stories from those who've experienced the beauty of our craftsmanship."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {testimonials.slice(0, 3).map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="card-premium p-8 relative"
            >
              <Quote size={32} className="text-gold/15 absolute top-6 right-6" />

              {/* Stars */}
              <div className="flex items-center gap-0.5 mb-5">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} size={14} className="fill-gold text-gold" />
                ))}
              </div>

              {/* Text */}
              <p className="font-body text-rich-black/70 leading-relaxed mb-6">
                "{testimonial.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-5 border-t border-warm-border/50">
                <img
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className="w-11 h-11 rounded-full object-cover"
                  loading="lazy"
                />
                <div>
                  <p className="font-body font-semibold text-sm text-rich-black">
                    {testimonial.name}
                  </p>
                  <p className="font-body text-caption text-rich-black/40">
                    {testimonial.location}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;
