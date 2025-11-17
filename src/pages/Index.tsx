
import React, { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import HeroSection from '@/components/HeroSection';
import ServicesSection from '@/components/ServicesSection';
import FeaturedProperties from '@/components/FeaturedProperties';
import TestimonialSection from '@/components/TestimonialSection';
import WelcomeVideo from '@/components/WelcomeVideo';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const Index = () => {
  const [showWelcome, setShowWelcome] = useState(true);
  
  useEffect(() => {
    // Hide welcome video after 5 seconds
    const timer = setTimeout(() => {
      setShowWelcome(false);
    }, 5000);
    
    // Check if user has seen the welcome video before
    const hasSeenWelcome = localStorage.getItem('hasSeenWelcome');
    if (hasSeenWelcome) {
      setShowWelcome(false);
      clearTimeout(timer);
    }
    
    return () => {
      clearTimeout(timer);
      // Set flag that user has seen welcome video
      localStorage.setItem('hasSeenWelcome', 'true');
    };
  }, []);
  
  // User can skip the welcome video
  const handleSkipWelcome = () => {
    setShowWelcome(false);
    localStorage.setItem('hasSeenWelcome', 'true');
  };
  
  if (showWelcome) {
    return (
      <div className="relative">
        <WelcomeVideo />
        <button 
          onClick={handleSkipWelcome}
          className="absolute top-4 right-4 bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-full transition-all"
        >
          Skip
        </button>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow">
        <HeroSection />
        <ServicesSection />
        <FeaturedProperties />
        
        {/* CTA Section */}
        <section className="bg-mellek-primary py-16 text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 font-heading">
              Ready to Start Your Real Estate Journey?
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Create an account today to list properties, request consultations, or verify documents.
            </p>
            <Button asChild size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white/10">
              <Link to="/register" className="flex items-center gap-2">
                Create Your Account <ArrowRight size={18} />
              </Link>
            </Button>
          </div>
        </section>
        
        <TestimonialSection />
      </main>
      
      <Footer />
    </div>
  );
};

export default Index;
