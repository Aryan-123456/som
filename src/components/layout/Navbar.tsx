import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, Heart, ShoppingBag, User, Menu, X, Diamond, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useScrollPosition } from '../../hooks/useScrollPosition';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import SearchModal from '../ui/SearchModal';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Shop', href: '/shop' },
  { label: 'Collections', href: '/collections/rings' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

const Navbar: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const { isScrolled } = useScrollPosition();
  const { totalItems } = useCart();
  const { itemCount: wishlistCount } = useWishlist();
  const location = useLocation();

  // Prevent background scrolling when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const isHome = location.pathname === '/';
  const navBg =
    isScrolled || !isHome || isMobileMenuOpen
      ? 'bg-white/95 backdrop-blur-md shadow-soft border-b border-warm-border/30'
      : 'bg-transparent';
  const textColor =
    isScrolled || !isHome || isMobileMenuOpen
      ? 'text-rich-black'
      : 'text-white';

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen((prev) => !prev);
  };

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${navBg}`}>
        <div className="container-main">
          <div className="flex items-center justify-between h-16 sm:h-18 md:h-22">
            {/* Mobile menu toggle */}
            <button
              type="button"
              onClick={toggleMobileMenu}
              className={`lg:hidden w-10 h-10 -ml-2 flex items-center justify-center rounded-lg active:bg-rich-black/10 ${textColor} transition-colors focus:outline-none`}
              aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            {/* Logo */}
            <Link
              to="/"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center gap-1.5 sm:gap-2"
            >
              <span
                className={`font-heading text-lg sm:text-xl md:text-2xl font-bold tracking-tight ${textColor} transition-colors`}
              >
                Style Oriented
              </span>
              <span className="text-gold font-heading text-lg sm:text-xl md:text-2xl font-light italic">
                Material
              </span>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-8" aria-label="Main navigation">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  to={link.href}
                  className={`relative font-body text-sm tracking-wide uppercase transition-colors duration-300
                    ${location.pathname === link.href ? 'text-gold font-semibold' : `${textColor} hover:text-gold`}
                    group`}
                >
                  {link.label}
                  <span
                    className={`absolute -bottom-1 left-0 h-px bg-gold transition-all duration-300
                      ${location.pathname === link.href ? 'w-full' : 'w-0 group-hover:w-full'}`}
                  />
                </Link>
              ))}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-0.5 sm:gap-1 md:gap-3">
              <button
                type="button"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  setIsSearchOpen(true);
                }}
                className={`p-2 sm:p-2.5 rounded-full hover:bg-rich-black/5 active:bg-rich-black/10 transition-colors ${textColor}`}
                aria-label="Search"
              >
                <Search size={19} className="sm:w-5 sm:h-5" />
              </button>

              <Link
                to="/wishlist"
                onClick={() => setIsMobileMenuOpen(false)}
                className={`p-2 sm:p-2.5 rounded-full hover:bg-rich-black/5 active:bg-rich-black/10 transition-colors relative ${textColor}`}
                aria-label="Wishlist"
              >
                <Heart size={19} className="sm:w-5 sm:h-5" />
                {wishlistCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 sm:w-5 sm:h-5 bg-gold text-white text-[9px] sm:text-[10px] font-bold rounded-full flex items-center justify-center">
                    {wishlistCount}
                  </span>
                )}
              </Link>

              <Link
                to="/cart"
                onClick={() => setIsMobileMenuOpen(false)}
                className={`p-2 sm:p-2.5 rounded-full hover:bg-rich-black/5 active:bg-rich-black/10 transition-colors relative ${textColor}`}
                aria-label="Cart"
              >
                <ShoppingBag size={19} className="sm:w-5 sm:h-5" />
                {totalItems > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 sm:w-5 sm:h-5 bg-gold text-white text-[9px] sm:text-[10px] font-bold rounded-full flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </Link>

              <Link
                to="/login"
                className={`hidden sm:flex p-2.5 rounded-full hover:bg-rich-black/5 transition-colors ${textColor}`}
                aria-label="Account"
              >
                <User size={20} />
              </Link>
            </div>
          </div>
        </div>

        {/* ── Mobile menu drawer ── */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              key="mobile-drawer"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className="lg:hidden fixed top-16 sm:top-18 left-0 right-0 bottom-0 bg-white z-50 overflow-y-auto border-t border-warm-border/30 flex flex-col justify-between shadow-2xl"
              style={{ height: 'calc(100dvh - 4rem)' }}
              aria-label="Mobile navigation"
            >
              {/* Gold accent line */}
              <div className="h-0.5 w-full bg-gradient-to-r from-gold/20 via-gold to-gold/20" />

              <div className="px-6 pt-6 pb-4 flex flex-col flex-1">
                {/* Navigation links */}
                <div className="space-y-1">
                  {navLinks.map((link, idx) => {
                    const isActive = location.pathname === link.href;
                    return (
                      <motion.div
                        key={link.label}
                        initial={{ opacity: 0, x: -14 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.22, delay: idx * 0.04 }}
                      >
                        <Link
                          to={link.href}
                          onClick={() => setIsMobileMenuOpen(false)}
                          className={`flex items-center justify-between py-4 border-b border-warm-border/30 font-heading text-xl tracking-wide transition-colors ${
                            isActive
                              ? 'text-gold font-semibold'
                              : 'text-rich-black hover:text-gold active:text-gold'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            {isActive && <Diamond size={12} className="text-gold fill-gold" />}
                            <span>{link.label}</span>
                          </div>
                          <ChevronRight
                            size={18}
                            className={`transition-colors ${isActive ? 'text-gold' : 'text-rich-black/30'}`}
                          />
                        </Link>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Quick search input trigger inside mobile drawer */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.22, delay: 0.25 }}
                  className="mt-6"
                >
                  <button
                    type="button"
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      setIsSearchOpen(true);
                    }}
                    className="w-full flex items-center gap-3 px-4 py-3.5 rounded-xl bg-cream/70 border border-warm-border text-rich-black/60 text-sm font-body hover:border-gold/50 transition-all text-left"
                  >
                    <Search size={17} className="text-gold" />
                    <span>Search jewellery, diamonds...</span>
                  </button>
                </motion.div>
              </div>

              {/* Drawer footer / Account action */}
              <div className="px-6 pb-8 pt-4 border-t border-warm-border/30 bg-ivory/50">
                <Link
                  to="/login"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center justify-between p-3.5 rounded-xl bg-white border border-warm-border/60 hover:border-gold/40 active:scale-[0.99] transition-all shadow-soft"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gold/10 text-gold flex items-center justify-center">
                      <User size={18} />
                    </div>
                    <div>
                      <p className="font-body text-sm font-semibold text-rich-black">My Account</p>
                      <p className="font-body text-[0.75rem] text-rich-black/50">Sign in or create account</p>
                    </div>
                  </div>
                  <ChevronRight size={16} className="text-rich-black/30" />
                </Link>

                <p className="font-body text-[0.7rem] text-rich-black/40 tracking-widest uppercase text-center mt-6">
                  Handcrafted Fine Jewellery
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
};

export default Navbar;
