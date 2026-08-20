import React, { useState, useMemo } from 'react';
import { Helmet } from 'react-helmet-async';
import { SlidersHorizontal, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Breadcrumb from '../components/ui/Breadcrumb';
import FilterSidebar from '../components/product/FilterSidebar';
import ProductGrid from '../components/product/ProductGrid';
import { products } from '../data/products';
import { Category } from '../types';

const sortOptions = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'newest', label: 'Newest First' },
  { value: 'rating', label: 'Top Rated' },
];

const Shop: React.FC = () => {
  const [selectedCategories, setSelectedCategories] = useState<Category[]>([]);
  const [selectedMaterials, setSelectedMaterials] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 15000]);
  const [sortBy, setSortBy] = useState('featured');
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (selectedCategories.length > 0) {
      result = result.filter((p) => selectedCategories.includes(p.category));
    }
    if (selectedMaterials.length > 0) {
      result = result.filter((p) => selectedMaterials.includes(p.material));
    }
    result = result.filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1]);

    switch (sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        result.sort((a, b) => (a.isNew === b.isNew ? 0 : a.isNew ? -1 : 1));
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      default:
        result.sort((a, b) => (a.isBestSeller === b.isBestSeller ? 0 : a.isBestSeller ? -1 : 1));
    }

    return result;
  }, [selectedCategories, selectedMaterials, priceRange, sortBy]);

  const clearFilters = () => {
    setSelectedCategories([]);
    setSelectedMaterials([]);
    setPriceRange([0, 15000]);
  };

  return (
    <>
      <Helmet>
        <title>Shop All Jewellery — Style Oriented Material</title>
        <meta
          name="description"
          content="Browse our complete collection of handcrafted rings, necklaces, bracelets, earrings, and watches. Premium jewellery with certified gemstones."
        />
        <link rel="canonical" href="https://styleorientedmaterial.com/shop" />
      </Helmet>

      <div className="bg-ivory min-h-screen">
        {/* Header banner */}
        <div className="bg-cream/50 py-12 md:py-16">
          <div className="container-main">
            <Breadcrumb items={[{ label: 'Shop' }]} />
            <h1 className="font-heading text-h1 md:text-display font-bold text-rich-black tracking-tight">
              Shop All
            </h1>
            <p className="font-body text-body-lg text-rich-black/60 mt-3 max-w-xl">
              Explore our entire collection of fine jewellery, each piece meticulously crafted to perfection.
            </p>
          </div>
        </div>

        <div className="container-main py-8 md:py-12">
          {/* Toolbar */}
          <div className="flex items-center justify-between mb-8 gap-4">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowMobileFilters(true)}
                className="lg:hidden flex items-center gap-2 px-4 py-2.5 rounded-xl border border-warm-border
                           font-body text-sm hover:bg-cream transition-colors"
              >
                <SlidersHorizontal size={16} />
                Filters
              </button>
              <p className="text-caption text-rich-black/50 font-body hidden sm:block">
                {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}
              </p>
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2.5 rounded-xl border border-warm-border bg-white
                         font-body text-sm text-rich-black cursor-pointer
                         focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/20"
            >
              {sortOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex gap-8 lg:gap-12">
            {/* Desktop sidebar */}
            <div className="hidden lg:block w-64 flex-shrink-0">
              <FilterSidebar
                selectedCategories={selectedCategories}
                selectedMaterials={selectedMaterials}
                priceRange={priceRange}
                onCategoryChange={setSelectedCategories}
                onMaterialChange={setSelectedMaterials}
                onPriceChange={setPriceRange}
                onClear={clearFilters}
              />
            </div>

            {/* Products */}
            <div className="flex-1">
              {filteredProducts.length > 0 ? (
                <ProductGrid products={filteredProducts} columns={3} />
              ) : (
                <div className="text-center py-20">
                  <p className="font-heading text-h3 text-rich-black/30 mb-3">No products found</p>
                  <p className="font-body text-rich-black/50 mb-6">
                    Try adjusting your filters to find what you're looking for.
                  </p>
                  <button onClick={clearFilters} className="btn-primary">
                    Clear Filters
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Mobile filter drawer */}
        <AnimatePresence>
          {showMobileFilters && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 bg-rich-black/50 backdrop-blur-sm lg:hidden"
                onClick={() => setShowMobileFilters(false)}
              />
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: 0 }}
                exit={{ x: '-100%' }}
                transition={{ type: 'spring', damping: 30, stiffness: 300 }}
                className="fixed inset-y-0 left-0 z-50 w-80 max-w-full bg-white shadow-elevated p-6 overflow-y-auto lg:hidden"
              >
                <div className="flex items-center justify-between mb-8">
                  <h2 className="font-heading text-h3 font-semibold">Filters</h2>
                  <button
                    onClick={() => setShowMobileFilters(false)}
                    className="p-2 rounded-lg hover:bg-cream transition-colors"
                  >
                    <X size={20} />
                  </button>
                </div>
                <FilterSidebar
                  selectedCategories={selectedCategories}
                  selectedMaterials={selectedMaterials}
                  priceRange={priceRange}
                  onCategoryChange={setSelectedCategories}
                  onMaterialChange={setSelectedMaterials}
                  onPriceChange={setPriceRange}
                  onClear={clearFilters}
                />
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </>
  );
};

export default Shop;
