import React, { useState, useEffect, useRef } from 'react';
import { Search, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { products } from '../../data/products';
import { formatPrice } from '../../utils/formatters';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const filteredProducts = query.length > 1
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.category.toLowerCase().includes(query.toLowerCase()) ||
          p.material.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 6)
    : [];

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] bg-rich-black/60 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="max-w-2xl mx-auto mt-24 mx-4 sm:mx-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-white rounded-2xl shadow-elevated overflow-hidden">
              <div className="flex items-center gap-3 p-5 border-b border-warm-border">
                <Search size={20} className="text-rich-black/40" />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search for rings, necklaces, diamonds..."
                  className="flex-1 text-body-lg font-body text-rich-black placeholder:text-rich-black/40 outline-none bg-transparent"
                />
                <button
                  onClick={onClose}
                  className="p-1.5 rounded-lg hover:bg-cream transition-colors"
                  aria-label="Close search"
                >
                  <X size={18} />
                </button>
              </div>

              {filteredProducts.length > 0 && (
                <div className="max-h-96 overflow-y-auto">
                  {filteredProducts.map((product) => (
                    <Link
                      key={product.id}
                      to={`/product/${product.id}`}
                      onClick={() => {
                        setQuery('');
                        onClose();
                      }}
                      className="flex items-center gap-4 p-4 hover:bg-cream/50 transition-colors"
                    >
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="w-14 h-14 rounded-xl object-cover"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="font-body font-medium text-rich-black truncate">
                          {product.name}
                        </p>
                        <p className="text-caption text-rich-black/50 capitalize">
                          {product.category} · {product.material}
                        </p>
                      </div>
                      <span className="font-body font-semibold text-gold">
                        {formatPrice(product.price)}
                      </span>
                    </Link>
                  ))}
                </div>
              )}

              {query.length > 1 && filteredProducts.length === 0 && (
                <div className="p-8 text-center">
                  <p className="text-rich-black/50 font-body">No results found for "{query}"</p>
                </div>
              )}

              {query.length <= 1 && (
                <div className="p-6">
                  <p className="text-caption text-rich-black/40 font-body mb-3">Popular Searches</p>
                  <div className="flex flex-wrap gap-2">
                    {['Diamond Rings', 'Gold Necklaces', 'Pearl Earrings', 'Watches', 'Bracelets'].map(
                      (term) => (
                        <button
                          key={term}
                          onClick={() => setQuery(term)}
                          className="px-4 py-2 rounded-full bg-cream text-caption font-body text-rich-black/70
                                     hover:bg-gold/10 hover:text-gold transition-colors"
                        >
                          {term}
                        </button>
                      )
                    )}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SearchModal;
