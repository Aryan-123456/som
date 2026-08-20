import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Diamond } from 'lucide-react';

/* ── Floating gem shape component ──────────────────────────── */
const FloatingGem: React.FC<{
  size: number;
  x: string;
  y: string;
  delay: number;
  duration: number;
  rotate?: number;
  opacity?: number;
}> = ({ size, x, y, delay, duration, rotate = 45, opacity = 0.12 }) => (
  <motion.div
    className="absolute pointer-events-none"
    style={{ left: x, top: y }}
    initial={{ opacity: 0, scale: 0.5, rotate: 0 }}
    animate={{
      opacity: [0, opacity, opacity, 0],
      scale: [0.5, 1, 1, 0.5],
      rotate: [0, rotate, rotate * 2, rotate * 3],
      y: [0, -20, 0, 20, 0],
    }}
    transition={{
      duration,
      delay,
      repeat: Infinity,
      ease: 'easeInOut',
    }}
  >
    <div
      className="border border-gold/30"
      style={{
        width: size,
        height: size,
        transform: `rotate(${rotate}deg)`,
        background: `linear-gradient(135deg, rgba(201,169,110,0.08) 0%, transparent 60%)`,
      }}
    />
  </motion.div>
);

/* ── Particle dot ──────────────────────────────────────────── */
const ParticleDot: React.FC<{ x: string; y: string; delay: number; size?: number }> = ({
  x,
  y,
  delay,
  size = 3,
}) => (
  <motion.div
    className="absolute rounded-full bg-gold/25 pointer-events-none"
    style={{ left: x, top: y, width: size, height: size }}
    animate={{ opacity: [0, 1, 0], scale: [0.5, 1.2, 0.5] }}
    transition={{ duration: 3, delay, repeat: Infinity, ease: 'easeInOut' }}
  />
);

const HeroSection: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-rich-black">
      {/* ── Layered background gradients ── */}
      <div className="absolute inset-0">
        {/* Primary radial glow */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 80% 60% at 50% 40%, rgba(201,169,110,0.10) 0%, transparent 70%)',
          }}
        />
        {/* Secondary accent glow */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 50% 80% at 80% 20%, rgba(201,169,110,0.06) 0%, transparent 60%)',
          }}
        />
        {/* Bottom fade */}
        <div className="absolute inset-0 bg-gradient-to-t from-rich-black via-transparent to-rich-black/60" />
        {/* Subtle noise texture overlay */}
        <div className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E")`,
            backgroundSize: '128px 128px',
          }}
        />
      </div>

      {/* ── Floating geometric shapes (fewer on mobile to reduce visual noise) ── */}
      <FloatingGem size={50} x="8%" y="15%" delay={0} duration={12} rotate={45} opacity={0.08} />
      <FloatingGem size={35} x="85%" y="20%" delay={2} duration={14} rotate={-30} opacity={0.06} />
      <div className="hidden md:block">
        <FloatingGem size={120} x="75%" y="65%" delay={1} duration={16} rotate={60} opacity={0.05} />
        <FloatingGem size={40} x="15%" y="75%" delay={3} duration={10} rotate={-45} opacity={0.07} />
        <FloatingGem size={60} x="50%" y="10%" delay={4} duration={13} rotate={20} opacity={0.06} />
      </div>
      <FloatingGem size={25} x="90%" y="80%" delay={1.5} duration={11} rotate={-60} opacity={0.08} />

      {/* ── Particle dots (show fewer on mobile) ── */}
      <ParticleDot x="12%" y="30%" delay={0.5} />
      <ParticleDot x="70%" y="25%" delay={0.8} size={4} />
      <ParticleDot x="60%" y="80%" delay={2} />
      <ParticleDot x="40%" y="90%" delay={0.3} size={3} />
      <div className="hidden md:block">
        <ParticleDot x="25%" y="60%" delay={1.2} size={2} />
        <ParticleDot x="88%" y="50%" delay={1.6} size={2} />
        <ParticleDot x="95%" y="35%" delay={2.5} size={2} />
        <ParticleDot x="5%" y="55%" delay={1.8} size={2} />
      </div>

      {/* ── Sweeping shimmer line ── */}
      <motion.div
        className="absolute h-px w-full pointer-events-none"
        style={{
          top: '50%',
          background:
            'linear-gradient(90deg, transparent 0%, transparent 30%, rgba(201,169,110,0.25) 50%, transparent 70%, transparent 100%)',
          backgroundSize: '200% 100%',
        }}
        animate={{ backgroundPosition: ['-200% 0', '200% 0'] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'linear', delay: 2 }}
      />

      {/* ── Decorative border lines (hidden on mobile to save space) ── */}
      <motion.div
        className="hidden md:block absolute left-16 top-1/4 bottom-1/4 w-px pointer-events-none"
        style={{
          background: 'linear-gradient(to bottom, transparent, rgba(201,169,110,0.15), transparent)',
        }}
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 1.5, delay: 0.8 }}
      />
      <motion.div
        className="hidden md:block absolute right-16 top-1/4 bottom-1/4 w-px pointer-events-none"
        style={{
          background: 'linear-gradient(to bottom, transparent, rgba(201,169,110,0.15), transparent)',
        }}
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 1.5, delay: 1.0 }}
      />

      {/* ── Content ── */}
      <div className="relative z-10 container-main w-full px-5 sm:px-6">
        <div className="flex flex-col items-center text-center pt-24 pb-16 sm:pt-28 sm:pb-20 md:pt-40 md:pb-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col items-center"
          >
            {/* Tag line */}
            <div className="flex items-center gap-2 mb-6 sm:mb-8">
              <Sparkles size={14} className="text-gold sm:w-4 sm:h-4" />
              <span className="font-body text-[0.75rem] sm:text-caption uppercase tracking-[0.2em] sm:tracking-[0.25em] text-gold">
                Handcrafted Excellence
              </span>
              <Sparkles size={14} className="text-gold sm:w-4 sm:h-4" />
            </div>

            {/* Decorative diamond divider */}
            <motion.div
              className="flex items-center gap-3 mb-6 sm:mb-8"
              initial={{ opacity: 0, scaleX: 0 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <div className="h-px w-12 md:w-20 bg-gradient-to-r from-transparent to-gold/40" />
              <Diamond size={14} className="text-gold/60" />
              <div className="h-px w-12 md:w-20 bg-gradient-to-l from-transparent to-gold/40" />
            </motion.div>

            {/* Heading */}
            <h1 className="font-heading text-[2rem] sm:text-4xl md:text-display lg:text-[4.5rem] font-bold text-white leading-[1.15] sm:leading-tight tracking-tight mb-4 sm:mb-6">
              Where Artistry
              <br />
              Meets{' '}
              <span className="relative italic text-gold">
                Elegance
                <motion.span
                  className="absolute -bottom-1 left-0 h-px w-full bg-gradient-to-r from-transparent via-gold/50 to-transparent"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 1, delay: 1 }}
                />
              </span>
            </h1>

            {/* Subtext */}
            <p className="font-body text-[0.95rem] sm:text-body-lg text-white/60 max-w-xs sm:max-w-lg md:max-w-xl mb-8 sm:mb-12 leading-relaxed">
              Discover our curated collection of extraordinary jewellery, crafted with certified
              gemstones and precious metals by master artisans.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full sm:w-auto">
              <Link to="/shop" className="btn-primary text-sm sm:text-base px-8 sm:px-10 py-3.5 sm:py-4 w-full sm:w-auto justify-center">
                Explore Collection
                <ArrowRight size={18} />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3.5 sm:py-4 rounded-full
                           border border-white/20 text-white font-body font-semibold text-sm
                           uppercase tracking-wide hover:border-gold/40 hover:text-gold
                           transition-all duration-300 w-full sm:w-auto"
              >
                Our Story
              </Link>
            </div>
          </motion.div>

          {/* ── Stats ── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-wrap items-center justify-center gap-6 sm:gap-8 md:gap-16 mt-12 sm:mt-16 md:mt-20 pt-6 sm:pt-8 border-t border-white/10 w-full"
          >
            {[
              { value: '15K+', label: 'Happy Clients' },
              { value: '500+', label: 'Unique Designs' },
              { value: '99.8%', label: 'Satisfaction Rate' },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.8 + i * 0.15 }}
              >
                <p className="font-heading text-xl sm:text-2xl md:text-3xl font-bold text-gold">{stat.value}</p>
                <p className="font-body text-[0.75rem] sm:text-caption text-white/40 mt-0.5 sm:mt-1">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* ── Scroll indicator ── */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-4 sm:bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-white/30 text-[11px] font-body uppercase tracking-[0.2em]">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-gold/30 to-transparent" />
      </motion.div>
    </section>
  );
};

export default HeroSection;
