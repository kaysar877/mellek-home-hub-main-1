
import React from 'react';
import { Quote } from 'lucide-react';

interface Testimonial {
  id: number;
  name: string;
  role: string;
  text: string;
  avatarUrl: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "Homeowner",
    text: "Mellek made selling my property so easy. Their consultation service guided me through every step, and I got a better price than expected!",
    avatarUrl: "https://randomuser.me/api/portraits/women/44.jpg"
  },
  {
    id: 2,
    name: "Michael Chen",
    role: "First-time Buyer",
    text: "As a first-time buyer, I was nervous about paperwork. Mellek's administrative verification service saved me from potential legal issues.",
    avatarUrl: "https://randomuser.me/api/portraits/men/46.jpg"
  },
  {
    id: 3,
    name: "Aisha Rahman",
    role: "Property Investor",
    text: "I've used many real estate platforms, but Mellek stands out for its comprehensive approach. The consultation service is worth every penny.",
    avatarUrl: "https://randomuser.me/api/portraits/women/63.jpg"
  }
];

const TestimonialSection = () => {
  return (
    <section className="bg-mellek-light py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-slide-up">
          <h2 className="text-3xl md:text-4xl font-bold text-mellek-dark font-heading">
            What Our Clients Say
          </h2>
          <p className="text-gray-600 mt-2 max-w-2xl mx-auto">
            Discover why clients choose Mellek for their real estate journey
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={testimonial.id} 
              className="bg-white p-6 rounded-lg shadow-md flex flex-col h-full hover-lift animate-slide-up" 
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="text-mellek-accent mb-4 animate-float">
                <Quote size={32} />
              </div>
              <p className="text-gray-700 mb-6 flex-grow">{testimonial.text}</p>
              <div className="flex items-center">
                <img 
                  src={testimonial.avatarUrl} 
                  alt={testimonial.name} 
                  className="w-12 h-12 rounded-full mr-4 transition-transform duration-300 hover:scale-110"
                />
                <div>
                  <h4 className="font-semibold text-mellek-dark">{testimonial.name}</h4>
                  <p className="text-gray-500 text-sm">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;
