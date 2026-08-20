import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import { collections } from '../../data/collections';

const FeaturedCollections: React.FC = () => {
  return (
    <section className="py-20 md:py-32 bg-ivory">
      <div className="container-main">
        <SectionHeading
          title="Explore Collections"
          subtitle="Each collection is a celebration of exceptional craftsmanship and timeless beauty."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {collections.slice(0, 3).map((collection, index) => (
            <motion.div
              key={collection.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
            >
              <Link
                to={`/collections/${collection.slug}`}
                className="group block relative overflow-hidden rounded-2xl aspect-[4/5]"
              >
                <img
                  src={collection.image}
                  alt={collection.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-rich-black/70 via-rich-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                  <p className="text-gold text-caption font-body uppercase tracking-wider mb-2">
                    {collection.productCount} Pieces
                  </p>
                  <h3 className="font-heading text-h3 font-semibold text-white mb-2">
                    {collection.name}
                  </h3>
                  <p className="font-body text-caption text-white/60 mb-4 line-clamp-2">
                    {collection.description}
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-gold font-body text-sm font-medium group-hover:gap-3 transition-all duration-300">
                    Shop Now <ArrowRight size={15} />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Two wider cards for remaining */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mt-6 md:mt-8">
          {collections.slice(3).map((collection, index) => (
            <motion.div
              key={collection.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
            >
              <Link
                to={`/collections/${collection.slug}`}
                className="group block relative overflow-hidden rounded-2xl aspect-[16/9]"
              >
                <img
                  src={collection.image}
                  alt={collection.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-rich-black/70 via-rich-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                  <p className="text-gold text-caption font-body uppercase tracking-wider mb-2">
                    {collection.productCount} Pieces
                  </p>
                  <h3 className="font-heading text-h3 font-semibold text-white mb-2">
                    {collection.name}
                  </h3>
                  <span className="inline-flex items-center gap-1.5 text-gold font-body text-sm font-medium group-hover:gap-3 transition-all duration-300">
                    Shop Now <ArrowRight size={15} />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedCollections;
