
import React from 'react';
import { Button } from "@/components/ui/button";
import { Link } from 'react-router-dom';
import { animated, useSpring } from 'react-spring';

const HeroSection = () => {
  const fadeIn = useSpring({
    from: { opacity: 0, transform: 'translateY(20px)' },
    to: { opacity: 1, transform: 'translateY(0)' },
    config: { duration: 300 }
  });

  const fadeInDelayed = useSpring({
    from: { opacity: 0, transform: 'translateY(20px)' },
    to: { opacity: 1, transform: 'translateY(0)' },
    config: { duration: 300, tension: 280, friction: 60 },
    delay: 300
  });

  const fadeInMoreDelayed = useSpring({
    from: { opacity: 0, transform: 'translateY(20px)' },
    to: { opacity: 1, transform: 'translateY(0)' },
    config: { duration: 300, tension: 280, friction: 60 },
    delay: 600
  });

  return (
    <div className="relative h-[70vh] flex items-center overflow-hidden">
      <div className="absolute inset-0 bg-black/30 z-10"></div>
      
      {/* Animated Image Background */}
      <div className="absolute inset-0 w-full h-full">
        <div className="relative w-full h-full bg-mellek-primary overflow-hidden">
          {/* Background Image */}
          <div className="absolute inset-0 w-full h-full bg-cover bg-center"
               style={{
                 backgroundImage: `url('/lovable-uploads/04a4f202-73b7-4733-8f46-ad0b78131aed.png')`,
               }}>
            
            {/* Animated elements overlay */}
            <div className="absolute inset-0 w-full h-full">
              {/* Construction Service Icon Animation */}
              <div className="absolute top-[60%] left-[15%] opacity-0 animate-float" style={{animationDelay: '0.5s', animationDuration: '12s'}}>
                <div className="w-16 h-16 md:w-24 md:h-24 hover-scale">
                  <svg viewBox="0 0 100 100" className="w-full h-full">
                    <path d="M20,80 L30,60 L70,60 L80,80 Z" fill="none" stroke="#e8a642" strokeWidth="2" className="animate-draw" />
                    <rect x="40" y="30" width="20" height="30" fill="none" stroke="#e8a642" strokeWidth="2" className="animate-draw" style={{animationDelay: '0.3s'}} />
                    <line x1="10" y1="80" x2="90" y2="80" stroke="#e8a642" strokeWidth="2" className="animate-draw" style={{animationDelay: '0.6s'}} />
                    <path d="M30,30 L50,10 L70,30" fill="none" stroke="#e8a642" strokeWidth="2" className="animate-draw" style={{animationDelay: '0.9s'}} />
                  </svg>
                </div>
              </div>
              
              {/* Audit Icon Animation */}
              <div className="absolute top-[40%] left-[40%] opacity-0 animate-float" style={{animationDelay: '1s', animationDuration: '10s'}}>
                <div className="w-16 h-16 md:w-24 md:h-24 hover-scale">
                  <svg viewBox="0 0 100 100" className="w-full h-full">
                    <rect x="20" y="20" width="60" height="70" fill="none" stroke="#e8a642" strokeWidth="2" className="animate-draw" />
                    <line x1="35" y1="40" x2="65" y2="40" stroke="#e8a642" strokeWidth="2" className="animate-draw" style={{animationDelay: '0.3s'}} />
                    <line x1="35" y1="50" x2="65" y2="50" stroke="#e8a642" strokeWidth="2" className="animate-draw" style={{animationDelay: '0.6s'}} />
                    <line x1="35" y1="60" x2="65" y2="60" stroke="#e8a642" strokeWidth="2" className="animate-draw" style={{animationDelay: '0.9s'}} />
                    <circle cx="50" cy="75" r="5" fill="none" stroke="#e8a642" strokeWidth="2" className="animate-draw" style={{animationDelay: '1.2s'}} />
                  </svg>
                </div>
              </div>
              
              {/* Consulting Icon Animation */}
              <div className="absolute top-[35%] right-[30%] opacity-0 animate-float" style={{animationDelay: '1.5s', animationDuration: '14s'}}>
                <div className="w-16 h-16 md:w-24 md:h-24 hover-scale">
                  <svg viewBox="0 0 100 100" className="w-full h-full">
                    <circle cx="50" cy="35" r="20" fill="none" stroke="#e8a642" strokeWidth="2" className="animate-draw" />
                    <path d="M40,30 C40,30 45,40 50,30 C55,40 60,30 60,30" fill="none" stroke="#e8a642" strokeWidth="2" className="animate-draw" style={{animationDelay: '0.3s'}} />
                    <rect x="30" y="55" width="40" height="25" fill="none" stroke="#e8a642" strokeWidth="2" className="animate-draw" style={{animationDelay: '0.6s'}} />
                    <path d="M30,65 L70,65" stroke="#e8a642" strokeWidth="2" className="animate-draw" style={{animationDelay: '0.9s'}} />
                  </svg>
                </div>
              </div>
              
              {/* Rent/Sell/Buy Icon Animation */}
              <div className="absolute top-[55%] right-[15%] opacity-0 animate-float" style={{animationDelay: '2s', animationDuration: '11s'}}>
                <div className="w-16 h-16 md:w-24 md:h-24 hover-scale">
                  <svg viewBox="0 0 100 100" className="w-full h-full">
                    <path d="M20,70 L50,30 L80,70 Z" fill="none" stroke="#e8a642" strokeWidth="2" className="animate-draw" />
                    <rect x="40" y="60" width="20" height="20" fill="none" stroke="#e8a642" strokeWidth="2" className="animate-draw" style={{animationDelay: '0.3s'}} />
                    <circle cx="65" cy="50" r="15" fill="none" stroke="#e8a642" strokeWidth="2" className="animate-draw" style={{animationDelay: '0.6s'}} />
                    <path d="M65,45 L65,50 L70,50" fill="none" stroke="#e8a642" strokeWidth="2" className="animate-draw" style={{animationDelay: '0.9s'}} />
                  </svg>
                </div>
              </div>
              
              {/* Animated "SERVICES" text */}
              <div className="absolute top-[15%] left-[10%] opacity-0 animate-slide-in" style={{animationDelay: '0.2s'}}>
                <h2 className="text-4xl md:text-6xl font-bold text-[#e8a642] tracking-wider font-heading">SERVICES</h2>
              </div>
              
              {/* Animated Mellek logo */}
              <div className="absolute top-[15%] right-[10%] opacity-0 animate-slide-in" style={{animationDelay: '0.8s'}}>
                <div className="w-16 h-16 md:w-24 md:h-24">
                  <img src="/lovable-uploads/fimelki-logo.png" alt="Mellek" className="w-full h-full object-contain" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="relative z-20 container mx-auto px-4 text-center text-white">
        <animated.h1 style={fadeIn} className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 font-heading">
          Your Journey to the Perfect Property Starts Here
        </animated.h1>
        <animated.p style={fadeInDelayed} className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
          Explore, consult, and handle all your real estate needs in one place
        </animated.p>
        <animated.div style={fadeInMoreDelayed} className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild size="lg" className="bg-mellek-primary hover:bg-mellek-secondary text-white transition-all duration-300">
            <Link to="/buy-sell">Buy or Sell Property</Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white/20 transition-all duration-300">
            <Link to="/consultation">Get Expert Consultation</Link>
          </Button>
        </animated.div>
      </div>
      
      {/* CSS for Animations */}
      <style>
        {`
          @keyframes float {
            0% { transform: translateY(20px); opacity: 0; }
            5% { opacity: 1; }
            50% { transform: translateY(-10px); }
            95% { opacity: 1; }
            100% { transform: translateY(20px); opacity: 0; }
          }
          
          @keyframes draw {
            from { stroke-dashoffset: 1000; }
            to { stroke-dashoffset: 0; }
          }
          
          @keyframes slide-in {
            from { transform: translateX(-100px); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
          }
          
          .animate-float {
            animation-name: float;
            animation-timing-function: ease-in-out;
            animation-iteration-count: infinite;
          }
          
          .animate-draw {
            stroke-dasharray: 1000;
            stroke-dashoffset: 1000;
            animation: draw 2s ease-in-out forwards;
          }
          
          .animate-slide-in {
            animation: slide-in 1s ease-out forwards;
          }
        `}
      </style>
    </div>
  );
};

export default HeroSection;
