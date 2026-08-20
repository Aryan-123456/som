import React from 'react';
import { useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Breadcrumb from '../components/ui/Breadcrumb';
import ProductGrid from '../components/product/ProductGrid';
import { products } from '../data/products';
import { collections } from '../data/collections';

const Collection: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const collection = collections.find((c) => c.slug === slug);
  const collectionProducts = products.filter((p) => p.category === slug);

  if (!collection) {
    return (
      <div className="min-h-screen bg-ivory flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-heading text-h1 text-rich-black mb-4">Collection Not Found</h1>
          <p className="font-body text-rich-black/60">The collection you're looking for doesn't exist.</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>{collection.name} Collection — Style Oriented Material</title>
        <meta
          name="description"
          content={`${collection.description} Shop our ${collection.name.toLowerCase()} collection at Style Oriented Material.`}
        />
        <link rel="canonical" href={`https://styleorientedmaterial.com/collections/${slug}`} />
      </Helmet>

      <div className="bg-ivory min-h-screen">
        {/* Banner */}
        <div className="relative h-64 md:h-80 overflow-hidden">
          <img
            src={collection.image}
            alt={collection.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-rich-black/70 via-rich-black/30 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 container-main pb-8">
            <Breadcrumb
              items={[
                { label: 'Collections', href: '/shop' },
                { label: collection.name },
              ]}
            />
            <h1 className="font-heading text-h1 md:text-display font-bold text-white tracking-tight">
              {collection.name}
            </h1>
            <p className="font-body text-body-lg text-white/70 mt-2 max-w-xl">
              {collection.description}
            </p>
          </div>
        </div>

        {/* Products */}
        <div className="container-main py-12 md:py-16">
          <div className="flex items-center justify-between mb-8">
            <p className="text-caption text-rich-black/50 font-body">
              {collectionProducts.length} {collectionProducts.length === 1 ? 'piece' : 'pieces'}
            </p>
          </div>

          {collectionProducts.length > 0 ? (
            <ProductGrid products={collectionProducts} columns={4} />
          ) : (
            <div className="text-center py-20">
              <p className="font-heading text-h3 text-rich-black/30">Coming Soon</p>
              <p className="font-body text-rich-black/50 mt-3">
                New pieces are being added to this collection.
              </p>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Collection;
