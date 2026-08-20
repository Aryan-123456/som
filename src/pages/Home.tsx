import React from 'react';
import { Helmet } from 'react-helmet-async';
import HeroSection from '../components/home/HeroSection';
import FeaturedCollections from '../components/home/FeaturedCollections';
import BestSellers from '../components/home/BestSellers';
import WhyChooseUs from '../components/home/WhyChooseUs';
import TestimonialSection from '../components/home/TestimonialSection';
import NewsletterSection from '../components/home/NewsletterSection';

const Home: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>Style Oriented Material — Fine Handcrafted Jewellery</title>
        <meta
          name="description"
          content="Discover exquisite handcrafted jewellery at Style Oriented Material. Premium rings, necklaces, bracelets, earrings, and watches crafted with certified gemstones and precious metals."
        />
        <meta property="og:title" content="Style Oriented Material — Fine Handcrafted Jewellery" />
        <meta property="og:description" content="Extraordinary jewellery crafted with passion and precision." />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://styleorientedmaterial.com" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            "name": "Style Oriented Material",
            "url": "https://styleorientedmaterial.com",
            "description": "Fine handcrafted jewellery with certified gemstones and precious metals.",
            "logo": "https://styleorientedmaterial.com/favicon.svg",
          })}
        </script>
      </Helmet>

      <HeroSection />
      <FeaturedCollections />
      <BestSellers />
      <WhyChooseUs />
      <TestimonialSection />
      <NewsletterSection />
    </>
  );
};

export default Home;
