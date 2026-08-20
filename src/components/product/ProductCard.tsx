import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { Product } from '../../types';
import { formatPrice, getDiscountPercentage } from '../../utils/formatters';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';

interface ProductCardProps {
  product: Product;
  index?: number;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, index = 0 }) => {
  const { addItem, isInCart } = useCart();
  const { toggleItem, isInWishlist } = useWishlist();

  const inCart = isInCart(product.id);
  const inWishlist = isInWishlist(product.id);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group"
    >
      <div className="relative overflow-hidden rounded-2xl bg-cream/50 mb-4">
        {/* Badges */}
        <div className="absolute top-3 left-3 z-10 flex flex-col gap-2">
          {product.isNew && (
            <span className="px-3 py-1 bg-rich-black text-white text-[11px] font-body font-semibold uppercase tracking-wider rounded-full">
              New
            </span>
          )}
          {product.originalPrice && (
            <span className="px-3 py-1 bg-red-500 text-white text-[11px] font-body font-semibold uppercase tracking-wider rounded-full">
              -{getDiscountPercentage(product.price, product.originalPrice)}%
            </span>
          )}
          {product.isBestSeller && !product.isNew && (
            <span className="px-3 py-1 bg-gold text-white text-[11px] font-body font-semibold uppercase tracking-wider rounded-full">
              Best Seller
            </span>
          )}
        </div>

        {/* Wishlist */}
        <button
          onClick={() => toggleItem(product)}
          className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-white/80 backdrop-blur-sm
                     flex items-center justify-center shadow-soft
                     hover:bg-white transition-all duration-300"
          aria-label={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <Heart
            size={16}
            className={`transition-colors ${inWishlist ? 'fill-red-500 text-red-500' : 'text-rich-black/60'}`}
          />
        </button>

        {/* Image */}
        <Link to={`/product/${product.id}`}>
          <div className="aspect-[3/4] overflow-hidden">
            <img
              src={product.images[0]}
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              loading="lazy"
            />
          </div>
        </Link>

        {/* Quick add */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileHover={{ opacity: 1, y: 0 }}
          className="absolute bottom-0 left-0 right-0 p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        >
          <button
            onClick={() => addItem(product)}
            disabled={inCart}
            className={`w-full py-3 rounded-xl font-body text-sm font-semibold uppercase tracking-wide
                       flex items-center justify-center gap-2 transition-all duration-300
                       ${inCart
                         ? 'bg-rich-black/80 text-white cursor-default'
                         : 'bg-white/90 backdrop-blur-sm text-rich-black hover:bg-gold hover:text-white shadow-soft'
                       }`}
          >
            <ShoppingBag size={15} />
            {inCart ? 'In Cart' : 'Quick Add'}
          </button>
        </motion.div>
      </div>

      {/* Info */}
      <Link to={`/product/${product.id}`} className="block">
        <p className="text-caption text-gold uppercase tracking-wider font-body font-medium mb-1.5">
          {product.category}
        </p>
        <h3 className="font-heading text-base font-semibold text-rich-black group-hover:text-gold transition-colors duration-300 mb-2">
          {product.name}
        </h3>
        <div className="flex items-center gap-2 mb-2">
          <div className="flex items-center gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                size={12}
                className={`${i < Math.floor(product.rating) ? 'fill-gold text-gold' : 'text-warm-border'}`}
              />
            ))}
          </div>
          <span className="text-caption text-rich-black/40 font-body">({product.reviewCount})</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-body font-semibold text-rich-black">
            {formatPrice(product.price)}
          </span>
          {product.originalPrice && (
            <span className="font-body text-caption text-rich-black/40 line-through">
              {formatPrice(product.originalPrice)}
            </span>
          )}
        </div>
      </Link>
    </motion.div>
  );
};

export default ProductCard;
