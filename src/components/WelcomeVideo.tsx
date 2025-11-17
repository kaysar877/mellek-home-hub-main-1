
import React, { useEffect, useRef } from 'react';
import { ArrowDown } from 'lucide-react';

const WelcomeVideo: React.FC = () => {
  const videoRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    if (!videoRef.current) return;
    
    // Animation sequence
    const container = videoRef.current;
    
    // Create elements
    const title = document.createElement('div');
    title.className = 'text-5xl font-bold text-white mb-4 opacity-0 transform translate-y-10';
    title.textContent = 'Welcome to Mellek';
    
    const subtitle = document.createElement('div');
    subtitle.className = 'text-2xl text-white/80 mb-8 opacity-0 transform translate-y-10';
    subtitle.textContent = 'Your Dream Property Awaits';
    
    const logo = document.createElement('div');
    logo.className = 'w-24 h-24 rounded-full bg-white mb-8 opacity-0 transform scale-0';
    logo.innerHTML = `
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-full p-4">
        <path d="M3 9L12 2L21 9V20C21 20.5304 20.7893 21.0391 20.4142 21.4142C20.0391 21.7893 19.5304 22 19 22H5C4.46957 22 3.96086 21.7893 3.58579 21.4142C3.21071 21.0391 3 20.5304 3 20V9Z" stroke="#1E40AF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M9 22V12H15V22" stroke="#1E40AF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    `;
    
    // Scroll indicator
    const scrollIndicator = document.createElement('div');
    scrollIndicator.className = 'absolute bottom-12 left-1/2 transform -translate-x-1/2 opacity-0';
    scrollIndicator.innerHTML = `
      <div class="flex flex-col items-center text-white">
        <span class="text-sm mb-2">Scroll to Explore</span>
        <div class="animate-bounce">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 5v14M19 12l-7 7-7-7"/>
          </svg>
        </div>
      </div>
    `;
    
    // Add elements to container
    container.appendChild(logo);
    container.appendChild(title);
    container.appendChild(subtitle);
    container.appendChild(scrollIndicator);
    
    // Animation timeline
    setTimeout(() => {
      logo.style.opacity = '1';
      logo.style.transform = 'scale(1)';
      logo.style.transition = 'all 1s cubic-bezier(0.17, 0.67, 0.83, 0.67)';
    }, 500);
    
    setTimeout(() => {
      title.style.opacity = '1';
      title.style.transform = 'translateY(0)';
      title.style.transition = 'all 1s ease-out';
    }, 1500);
    
    setTimeout(() => {
      subtitle.style.opacity = '1';
      subtitle.style.transform = 'translateY(0)';
      subtitle.style.transition = 'all 1s ease-out';
    }, 2000);
    
    setTimeout(() => {
      scrollIndicator.style.opacity = '1';
      scrollIndicator.style.transition = 'opacity 1s ease-out';
    }, 3000);
    
    // Cleanup
    return () => {
      container.innerHTML = '';
    };
  }, []);
  
  return (
    <div className="relative w-full h-screen overflow-hidden bg-gradient-to-br from-mellek-primary to-mellek-secondary">
      <div 
        ref={videoRef} 
        className="absolute inset-0 flex flex-col items-center justify-center"
      ></div>
      <div className="absolute inset-0 bg-black/30"></div>
    </div>
  );
};

export default WelcomeVideo;
