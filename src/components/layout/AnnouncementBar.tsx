import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gift, Truck, Shield, Gem } from 'lucide-react';

const announcements = [
  { icon: Truck, text: 'Complimentary Worldwide Shipping on Orders Over $500' },
  { icon: Gift, text: 'Luxury Gift Wrapping Included With Every Purchase' },
  { icon: Shield, text: 'Lifetime Warranty on All Precious Metal Pieces' },
  { icon: Gem, text: 'Each Gemstone Comes With Certificate of Authenticity' },
];

const AnnouncementBar: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % announcements.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const current = announcements[currentIndex];
  const Icon = current.icon;

  return (
    <div className="hidden md:block bg-rich-black text-white py-2.5 relative overflow-hidden">
      <div className="container-main">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
            className="flex items-center justify-center gap-2 text-caption font-body tracking-wide"
          >
            <Icon size={14} className="text-gold" />
            <span>{current.text}</span>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default AnnouncementBar;
