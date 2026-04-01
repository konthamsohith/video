import React from 'react';
import { Marquee } from '../../components/Marquee';
import { Navbar } from '../../components/Navbar';
import { HeroSection } from '../../components/HeroSection';
import { Roadmap } from '../../components/Roadmap';
import { Benefits } from '../../components/Benefits';
import { Testimonial } from '../../components/Testimonial';
import { InstructorBio } from '../../components/InstructorBio';
import { Pricing } from '../../components/Pricing';
import { FAQ } from '../../components/FAQ';
import { FinalCTA } from '../../components/FinalCTA';
import { Footer } from '../../components/Footer';

export const Home = () => {
  return (
    <main className="main-layout">
      {/* Glow effects global to the top of the page */}
      <div className="glow left-glow"></div>
      <div className="glow right-glow"></div>
      
      <Marquee />
      <div className="hero-container">
        <Navbar />
        <HeroSection />
      </div>

      <Roadmap />
      <Benefits />
      <Testimonial />
      <InstructorBio />
      <Pricing />
      <FAQ />
      <FinalCTA />
      <Footer />
    </main>
  );
};
