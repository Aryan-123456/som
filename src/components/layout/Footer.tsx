import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Instagram, Facebook, Twitter, Youtube, ArrowRight } from 'lucide-react';

const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <footer className="bg-rich-black text-white">
      {/* Main footer */}
      <div className="container-main pt-20 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="inline-block mb-5">
              <span className="font-heading text-xl font-bold tracking-tight text-white">
                Style Oriented{' '}
              </span>
              <span className="text-gold font-heading text-xl font-light italic">Material</span>
            </Link>
            <p className="text-white/60 font-body text-caption leading-relaxed mb-6">
              Crafting extraordinary jewellery since 2010. Each piece tells a story of artistry,
              passion, and uncompromising quality.
            </p>
            <div className="flex gap-3">
              {[Instagram, Facebook, Twitter, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center
                             text-white/60 hover:text-gold hover:border-gold/50 transition-all duration-300"
                  aria-label={Icon.displayName}
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading text-h4 font-semibold mb-5 text-white">Quick Links</h3>
            <ul className="space-y-3">
              {[
                { label: 'Shop All', href: '/shop' },
                { label: 'New Arrivals', href: '/shop' },
                { label: 'Best Sellers', href: '/shop' },
                { label: 'Collections', href: '/collections/rings' },
                { label: 'About Us', href: '/about' },
                { label: 'Contact', href: '/contact' },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="text-white/60 font-body text-caption hover:text-gold transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-heading text-h4 font-semibold mb-5 text-white">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-gold mt-0.5 flex-shrink-0" />
                <span className="text-white/60 font-body text-caption">
                  142 Fifth Avenue, Suite 800
                  <br />
                  New York, NY 10011
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-gold flex-shrink-0" />
                <a href="tel:+12125551234" className="text-white/60 font-body text-caption hover:text-gold transition-colors">
                  +1 (212) 555-1234
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-gold flex-shrink-0" />
                <a href="mailto:hello@som.com" className="text-white/60 font-body text-caption hover:text-gold transition-colors">
                  hello@styleorientedmaterial.com
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-heading text-h4 font-semibold mb-5 text-white">Stay Connected</h3>
            <p className="text-white/60 font-body text-caption mb-5">
              Be the first to discover new collections and exclusive offers.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-3">
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  required
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10
                             font-body text-caption text-white placeholder:text-white/30
                             focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/20
                             transition-all duration-300"
                />
                <button
                  type="submit"
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 p-2 rounded-lg
                             bg-gold text-white hover:bg-gold-dark transition-colors"
                  aria-label="Subscribe"
                >
                  <ArrowRight size={16} />
                </button>
              </div>
              {subscribed && (
                <p className="text-gold text-caption font-body">Thank you for subscribing!</p>
              )}
            </form>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="container-main py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/40 font-body text-caption">
            © {new Date().getFullYear()} Style Oriented Material. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-white/40 font-body text-caption">
            <a href="#" className="hover:text-gold transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gold transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-gold transition-colors">Shipping</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
