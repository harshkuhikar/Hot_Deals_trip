import React from 'react';
import Hero from '../components/Hero';
import OffersCarousel from '../components/OffersCarousel';
import TravelBenefits from '../components/TravelBenefits';
import FlightDeals from '../components/FlightDeals';
import AboutSection from '../components/AboutSection';
import FeaturedHotels from '../components/FeaturedHotels';
import Testimonials from '../components/Testimonials';
import ArticlesSection from '../components/ArticlesSection';

const HomePage = () => {
  return (
    <>
      <Hero />
      <OffersCarousel />
      <TravelBenefits />
      <FlightDeals />
      <AboutSection />
      <FeaturedHotels />
      <Testimonials />
      <ArticlesSection />
    </>
  );
};

export default HomePage;