import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import FormationsSection from '../components/FormationsSection';
import ServicesSection from '../components/ServicesSection';
import StatsSection from '../components/StatsSection';
import ContactSection from '../components/ContactSection';
import Footer from '../components/Footer';

const Homepage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <FormationsSection />
        <ServicesSection />
        <StatsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default Homepage;
