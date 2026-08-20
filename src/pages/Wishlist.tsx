import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Heart, ShoppingBag, Trash2 } from 'lucide-react';
import Breadcrumb from '../components/ui/Breadcrumb';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/formatters';

const Wishlist: React.FC = () => {
  const { items, removeItem } = useWishlist();
  const { addItem, isInCart } = useCart();

  return (
    <>
      <Helmet>
        <title>Wishlist — Style Oriented Material</title>
        <meta name="description" content="Your saved jewellery pieces. Move items to your cart when you're ready." />
      </Helmet>

      <div className="bg-ivory min-h-screen">
        <div className="container-main py-4 pb-20">
          <Breadcrumb items={[{ label: 'Wishlist' }]} />

          <h1 className="font-heading text-h1 font-bold text-rich-black tracking-tight mb-2">
            Wishlist
          </h1>
          <p className="font-body text-rich-black/50 mb-8">
            {items.length} saved {items.length === 1 ? 'piece' : 'pieces'}
          </p>

          {items.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-20"
            >
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-cream flex items-center justify-center">
                <Heart size={32} className="text-rich-black/30" />
              </div>
              <h2 className="font-heading text-h3 text-rich-black mb-3">Your wishlist is empty</h2>
              <p className="font-body text-rich-black/50 mb-8 max-w-sm mx-auto">
                Save your favourite pieces here to revisit them anytime.
              </p>
              <Link to="/shop" className="btn-primary">
                Explore Collection
              </Link>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {items.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="card-premium overflow-hidden group"
                >
                  <Link
                    to={`/product/${product.id}`}
                    className="block aspect-[3/4] overflow-hidden"
                  >
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                  </Link>

                  <div className="p-5">
                    <p className="text-caption text-gold uppercase tracking-wider font-body font-medium mb-1">
                      {product.category}
                    </p>
                    <Link to={`/product/${product.id}`}>
                      <h3 className="font-heading text-base font-semibold text-rich-black hover:text-gold transition-colors mb-2 line-clamp-1">
                        {product.name}
                      </h3>
                    </Link>
                    <p className="font-body font-semibold text-rich-black mb-4">
                      {formatPrice(product.price)}
                    </p>

                    <div className="flex gap-2">
                      <button
                        onClick={() => addItem(product)}
                        disabled={isInCart(product.id)}
                        className={`flex-1 py-2.5 rounded-xl font-body text-sm font-medium flex items-center justify-center gap-1.5 transition-all
                          ${isInCart(product.id)
                            ? 'bg-rich-black/5 text-rich-black/40 cursor-default'
                            : 'bg-gold/10 text-gold hover:bg-gold hover:text-white'}`}
                      >
                        <ShoppingBag size={14} />
                        {isInCart(product.id) ? 'In Cart' : 'Add to Cart'}
                      </button>
                      <button
                        onClick={() => removeItem(product.id)}
                        className="w-10 h-10 rounded-xl border border-warm-border flex items-center justify-center
                                   text-rich-black/40 hover:text-red-500 hover:border-red-200 transition-all"
                        aria-label="Remove from wishlist"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Wishlist;
