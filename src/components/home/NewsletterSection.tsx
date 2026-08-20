import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send } from 'lucide-react';

const NewsletterSection: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <section className="py-20 md:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=1920&q=80"
          alt=""
          className="w-full h-full object-cover"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-rich-black/85" />
      </div>

      <div className="relative z-10 container-main text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-xl mx-auto"
        >
          <div className="divider-gold mx-auto mb-5" />
          <h2 className="font-heading text-h2 md:text-display font-semibold text-white tracking-tight mb-4">
            Join the Inner Circle
          </h2>
          <p className="font-body text-body-lg text-white/60 mb-10">
            Subscribe for exclusive access to new collections, private sales, and styling inspiration.
          </p>

          {subscribed ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-6 rounded-2xl bg-white/5 border border-gold/30"
            >
              <p className="font-body text-gold text-body-lg font-medium">
                ✨ Welcome to the inner circle!
              </p>
              <p className="font-body text-white/50 text-caption mt-2">
                Check your inbox for a special welcome offer.
              </p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="flex-1 px-6 py-4 rounded-full bg-white/5 border border-white/15
                           font-body text-white placeholder:text-white/30
                           focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/20
                           transition-all duration-300"
              />
              <button type="submit" className="btn-primary py-4">
                Subscribe
                <Send size={16} />
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default NewsletterSection;
