import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import ProductGrid from '../product/ProductGrid';
import { products } from '../../data/products';

const BestSellers: React.FC = () => {
  const bestSellers = products.filter((p) => p.isBestSeller).slice(0, 4);

  return (
    <section className="py-20 md:py-32 bg-cream/30">
      <div className="container-main">
        <SectionHeading
          title="Best Sellers"
          subtitle="Our most coveted pieces, chosen by discerning collectors worldwide."
        />

        <ProductGrid products={bestSellers} columns={4} />

        <div className="text-center mt-12">
          <Link to="/shop" className="btn-secondary">
            View All Products
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default BestSellers;
