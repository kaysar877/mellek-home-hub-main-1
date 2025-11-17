
import React from 'react';
import ServiceCard from './ServiceCard';
import { Home, FileCheck, MessageSquare } from 'lucide-react';

const ServicesSection = () => {
  const services = [
    {
      title: "Buy & Sell Property",
      description: "Browse listings or post your property for sale. Our platform connects buyers and sellers directly.",
      icon: Home,
      link: "/buy-sell"
    },
    {
      title: "Expert Consultation",
      description: "Get professional advice from real estate experts for any property-related questions or concerns.",
      icon: MessageSquare,
      link: "/consultation"
    },
    {
      title: "Administrative Verification",
      description: "Ensure all your property papers and documentation are legally valid and properly verified.",
      icon: FileCheck,
      link: "/administrative"
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-slide-up">
          <h2 className="text-3xl md:text-4xl font-bold text-mellek-dark font-heading">
            Our Services
          </h2>
          <p className="text-gray-600 mt-2 max-w-2xl mx-auto">
            Comprehensive real estate solutions tailored to your needs
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} style={{ animationDelay: `${index * 0.2}s` }}>
              <ServiceCard 
                title={service.title} 
                description={service.description}
                icon={service.icon}
                link={service.link}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
