import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { EmergencyBanner } from './components/EmergencyBanner';
import { ServicesSection } from './components/ServicesSection';
import { WhyChooseUs } from './components/WhyChooseUs';
import { AboutSection } from './components/AboutSection';
import { ServiceAreaSection } from './components/ServiceAreaSection';
import { LocationSection } from './components/LocationSection';
import { ContactSection } from './components/ContactSection';
import { FAQSection } from './components/FAQSection';
import { Footer } from './components/Footer';
import { MobileActionBar } from './components/MobileActionBar';

export const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#0B0F14] text-white flex flex-col selection:bg-orange-600 selection:text-white">
      {/* Header Navigation */}
      <Navbar />

      {/* Main Content Area */}
      <main className="flex-grow">
        {/* Hero Section */}
        <Hero />

        {/* Emergency Fast Response Callout */}
        <EmergencyBanner />

        {/* 7 Professional Services */}
        <ServicesSection />

        {/* Why Choose Siner Oto Lastik */}
        <WhyChooseUs />

        {/* Verified About Us */}
        <AboutSection />

        {/* Confirmed Service Area & Routes */}
        <ServiceAreaSection />

        {/* Verified Location, Coordinates & Interactive Map */}
        <LocationSection />

        {/* Contact Information & Real Validated Service Request Form */}
        <ContactSection />

        {/* Frequently Asked Questions (FAQ) */}
        <FAQSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Mobile Fixed Bottom Action Bar (CALL | WHATSAPP | DIRECTIONS) */}
      <MobileActionBar />
    </div>
  );
};

export default App;
