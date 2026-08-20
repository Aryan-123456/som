import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Heart, ShoppingBag, Star, Truck, Shield, RotateCcw, Check } from 'lucide-react';
import Breadcrumb from '../components/ui/Breadcrumb';
import ImageGallery from '../components/product/ImageGallery';
import ProductGrid from '../components/product/ProductGrid';
import { products } from '../data/products';
import { formatPrice, getDiscountPercentage } from '../utils/formatters';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const product = products.find((p) => p.id === id);
  const { addItem, isInCart } = useCart();
  const { toggleItem, isInWishlist } = useWishlist();
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'details' | 'shipping'>('details');

  if (!product) {
    return (
      <div className="min-h-screen bg-ivory flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-heading text-h1 text-rich-black mb-4">Product Not Found</h1>
          <p className="font-body text-rich-black/60 mb-6">
            The product you're looking for doesn't exist.
          </p>
          <Link to="/shop" className="btn-primary">
            Back to Shop
          </Link>
        </div>
      </div>
    );
  }

  const inCart = isInCart(product.id);
  const inWishlist = isInWishlist(product.id);

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    if (product.sizes && !selectedSize) return;
    addItem(product, quantity, selectedSize);
  };

  return (
    <>
      <Helmet>
        <title>{product.name} — Style Oriented Material</title>
        <meta name="description" content={product.shortDescription} />
        <meta property="og:title" content={`${product.name} — Style Oriented Material`} />
        <meta property="og:description" content={product.shortDescription} />
        <meta property="og:image" content={product.images[0]} />
        <link rel="canonical" href={`https://styleorientedmaterial.com/product/${product.id}`} />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            "name": product.name,
            "description": product.description,
            "image": product.images,
            "brand": { "@type": "Brand", "name": "Style Oriented Material" },
            "offers": {
              "@type": "Offer",
              "price": product.price,
              "priceCurrency": "USD",
              "availability": product.inStock
                ? "https://schema.org/InStock"
                : "https://schema.org/OutOfStock",
            },
            "aggregateRating": {
              "@type": "AggregateRating",
              "ratingValue": product.rating,
              "reviewCount": product.reviewCount,
            },
          })}
        </script>
      </Helmet>

      <div className="bg-ivory min-h-screen">
        <div className="container-main pt-4 pb-16 md:pb-24">
          <Breadcrumb
            items={[
              { label: 'Shop', href: '/shop' },
              { label: product.category.charAt(0).toUpperCase() + product.category.slice(1), href: `/collections/${product.category}` },
              { label: product.name },
            ]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 mt-4">
            {/* Image gallery */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <ImageGallery images={product.images} name={product.name} />
            </motion.div>

            {/* Product info */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="lg:py-4"
            >
              <p className="text-gold text-caption uppercase tracking-wider font-body font-medium mb-3">
                {product.category}
              </p>

              <h1 className="font-heading text-h2 md:text-h1 font-bold text-rich-black tracking-tight mb-4">
                {product.name}
              </h1>

              {/* Rating */}
              <div className="flex items-center gap-3 mb-6">
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className={i < Math.floor(product.rating) ? 'fill-gold text-gold' : 'text-warm-border'}
                    />
                  ))}
                </div>
                <span className="font-body text-sm text-rich-black/50">
                  {product.rating} · {product.reviewCount} reviews
                </span>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-3 mb-6">
                <span className="font-heading text-h2 font-bold text-rich-black">
                  {formatPrice(product.price)}
                </span>
                {product.originalPrice && (
                  <>
                    <span className="font-body text-body-lg text-rich-black/40 line-through">
                      {formatPrice(product.originalPrice)}
                    </span>
                    <span className="px-2.5 py-1 bg-red-50 text-red-600 text-caption font-body font-semibold rounded-full">
                      -{getDiscountPercentage(product.price, product.originalPrice)}%
                    </span>
                  </>
                )}
              </div>

              <p className="font-body text-rich-black/70 leading-relaxed mb-8">
                {product.shortDescription}
              </p>

              {/* Size selector */}
              {product.sizes && (
                <div className="mb-8">
                  <p className="font-body font-semibold text-sm text-rich-black uppercase tracking-wide mb-3">
                    Size
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {product.sizes.map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`min-w-[3rem] h-11 px-4 rounded-xl border font-body text-sm font-medium
                          transition-all duration-200
                          ${selectedSize === size
                            ? 'border-gold bg-gold/10 text-gold'
                            : 'border-warm-border text-rich-black/70 hover:border-gold/50'}`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity */}
              <div className="mb-8">
                <p className="font-body font-semibold text-sm text-rich-black uppercase tracking-wide mb-3">
                  Quantity
                </p>
                <div className="inline-flex items-center gap-1 border border-warm-border rounded-xl overflow-hidden">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-11 h-11 flex items-center justify-center hover:bg-cream transition-colors font-body"
                  >
                    −
                  </button>
                  <span className="w-12 text-center font-body font-medium">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-11 h-11 flex items-center justify-center hover:bg-cream transition-colors font-body"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3 mb-8">
                <button
                  onClick={handleAddToCart}
                  disabled={inCart || (!!product.sizes && !selectedSize)}
                  className={`flex-1 py-4 rounded-full font-body font-semibold text-sm uppercase tracking-wide
                    flex items-center justify-center gap-2 transition-all duration-300
                    ${inCart
                      ? 'bg-rich-black text-white cursor-default'
                      : 'btn-primary'
                    }
                    ${!!product.sizes && !selectedSize && !inCart ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  {inCart ? (
                    <>
                      <Check size={18} /> Added to Cart
                    </>
                  ) : (
                    <>
                      <ShoppingBag size={18} /> Add to Cart
                    </>
                  )}
                </button>
                <button
                  onClick={() => toggleItem(product)}
                  className={`w-14 h-14 rounded-full border flex items-center justify-center transition-all duration-300
                    ${inWishlist
                      ? 'border-red-200 bg-red-50 text-red-500'
                      : 'border-warm-border text-rich-black/50 hover:border-red-200 hover:text-red-500'}`}
                  aria-label={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
                >
                  <Heart size={20} className={inWishlist ? 'fill-current' : ''} />
                </button>
              </div>

              {/* Trust signals */}
              <div className="space-y-3 py-6 border-t border-b border-warm-border/50">
                {[
                  { icon: Truck, text: 'Free shipping on orders over $500' },
                  { icon: Shield, text: 'Lifetime warranty included' },
                  { icon: RotateCcw, text: '30-day hassle-free returns' },
                ].map(({ icon: Icon, text }) => (
                  <div key={text} className="flex items-center gap-3">
                    <Icon size={16} className="text-gold flex-shrink-0" />
                    <span className="font-body text-caption text-rich-black/60">{text}</span>
                  </div>
                ))}
              </div>

              {/* Tabs */}
              <div className="mt-8">
                <div className="flex gap-6 border-b border-warm-border/50 mb-6">
                  {(['details', 'shipping'] as const).map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`pb-3 font-body text-sm font-medium uppercase tracking-wide transition-colors relative
                        ${activeTab === tab ? 'text-gold' : 'text-rich-black/50 hover:text-rich-black'}`}
                    >
                      {tab === 'details' ? 'Details' : 'Shipping & Returns'}
                      {activeTab === tab && (
                        <motion.div
                          layoutId="tab-indicator"
                          className="absolute bottom-0 left-0 right-0 h-0.5 bg-gold"
                        />
                      )}
                    </button>
                  ))}
                </div>

                {activeTab === 'details' ? (
                  <div>
                    <p className="font-body text-rich-black/70 leading-relaxed mb-6">
                      {product.description}
                    </p>
                    <ul className="space-y-2.5">
                      {product.details.map((detail, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <div className="w-1.5 h-1.5 rounded-full bg-gold mt-2 flex-shrink-0" />
                          <span className="font-body text-sm text-rich-black/70">{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : (
                  <div className="space-y-4 font-body text-sm text-rich-black/70 leading-relaxed">
                    <p>
                      <strong className="text-rich-black">Complimentary Shipping:</strong> We offer
                      free insured worldwide shipping on all orders over $500. Standard delivery
                      takes 5-7 business days.
                    </p>
                    <p>
                      <strong className="text-rich-black">Express Delivery:</strong> Available for
                      $25, with delivery in 2-3 business days.
                    </p>
                    <p>
                      <strong className="text-rich-black">Returns:</strong> We accept returns within
                      30 days of delivery. Items must be in original condition with all packaging.
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          </div>

          {/* Related products */}
          {relatedProducts.length > 0 && (
            <div className="mt-20 md:mt-32">
              <div className="divider-gold mb-5" />
              <h2 className="font-heading text-h2 font-semibold text-rich-black tracking-tight mb-12">
                You May Also Like
              </h2>
              <ProductGrid products={relatedProducts} columns={4} />
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default ProductDetail;
