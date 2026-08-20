import React from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Gem, Heart, Globe, Users } from 'lucide-react';
import Breadcrumb from '../components/ui/Breadcrumb';
import SectionHeading from '../components/ui/SectionHeading';

const values = [
  {
    icon: Gem,
    title: 'Exceptional Quality',
    description: 'We source only the finest gemstones and precious metals, ensuring every piece meets our exacting standards.',
  },
  {
    icon: Heart,
    title: 'Passionate Craft',
    description: 'Our master artisans pour their hearts into every creation, blending traditional techniques with modern innovation.',
  },
  {
    icon: Globe,
    title: 'Ethical Sourcing',
    description: 'We are committed to responsible sourcing, ensuring every material is ethically obtained and conflict-free.',
  },
  {
    icon: Users,
    title: 'Client First',
    description: 'Your satisfaction is paramount. We offer personalized consultations, lifetime warranties, and dedicated support.',
  },
];

const About: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>About Us — Style Oriented Material</title>
        <meta
          name="description"
          content="Discover the story behind Style Oriented Material. Learn about our commitment to exceptional craftsmanship, ethical sourcing, and creating jewellery that tells your story."
        />
        <link rel="canonical" href="https://styleorientedmaterial.com/about" />
      </Helmet>

      <div className="bg-ivory min-h-screen">
        {/* Hero */}
        <div className="relative h-72 md:h-96 overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=1920&q=80"
            alt="Jewellery craftsmanship"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-rich-black/70 via-rich-black/30 to-rich-black/20" />
          <div className="absolute bottom-0 left-0 right-0 container-main pb-8">
            <Breadcrumb items={[{ label: 'About' }]} />
            <h1 className="font-heading text-h1 md:text-display font-bold text-white tracking-tight">
              Our Story
            </h1>
          </div>
        </div>

        {/* Story section */}
        <section className="py-20 md:py-28">
          <div className="container-main">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div className="divider-gold mb-5" />
                <h2 className="font-heading text-h2 md:text-h1 font-semibold text-rich-black tracking-tight mb-6">
                  Crafting Beauty
                  <br />
                  Since <span className="text-gold">2010</span>
                </h2>
                <div className="space-y-5 font-body text-rich-black/70 leading-relaxed">
                  <p>
                    Style Oriented Material was born from a simple belief: that fine jewellery should
                    be more than an accessory — it should be an expression of your most meaningful
                    moments and deepest emotions.
                  </p>
                  <p>
                    Founded in New York by a collective of master jewellers and gemologists, we
                    combine centuries-old craftsmanship techniques with contemporary design to create
                    pieces that are both timeless and distinctly modern.
                  </p>
                  <p>
                    Every gemstone is hand-selected by our experts, every setting is meticulously
                    crafted, and every piece undergoes rigorous quality inspection before it reaches
                    your hands. This is our promise of excellence.
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.15 }}
                className="relative"
              >
                <div className="rounded-2xl overflow-hidden aspect-[4/5]">
                  <img
                    src="https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=800&q=80"
                    alt="Our workshop"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-card p-6 max-w-[200px]">
                  <p className="font-heading text-h2 font-bold text-gold">15+</p>
                  <p className="font-body text-caption text-rich-black/60">Years of Excellence</p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-20 md:py-28 bg-cream/30">
          <div className="container-main">
            <SectionHeading
              title="Our Values"
              subtitle="The principles that guide every piece we create."
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => {
                const Icon = value.icon;
                return (
                  <motion.div
                    key={value.title}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="text-center"
                  >
                    <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-gold/10 flex items-center justify-center">
                      <Icon size={28} className="text-gold" />
                    </div>
                    <h3 className="font-heading text-h4 font-semibold text-rich-black mb-3">
                      {value.title}
                    </h3>
                    <p className="font-body text-caption text-rich-black/60 leading-relaxed">
                      {value.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-20 md:py-28">
          <div className="container-main">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
              {[
                { value: '15K+', label: 'Happy Clients' },
                { value: '500+', label: 'Unique Designs' },
                { value: '50+', label: 'Expert Artisans' },
                { value: '25+', label: 'Countries Served' },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <p className="font-heading text-display font-bold text-gold">{stat.value}</p>
                  <p className="font-body text-caption text-rich-black/60 mt-2">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default About;
