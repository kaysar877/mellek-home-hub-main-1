
import React from 'react';
import { Button } from "@/components/ui/button";
import { LucideIcon } from 'lucide-react';
import { Link } from 'react-router-dom';

interface ServiceCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  link: string;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ title, description, icon: Icon, link }) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 transition-all duration-300 hover:shadow-lg border border-gray-100 hover-lift animate-slide-up">
      <div className="flex justify-center mb-4">
        <div className="p-3 bg-mellek-primary/10 rounded-full animate-float">
          <Icon className="h-8 w-8 text-mellek-primary" />
        </div>
      </div>
      <h3 className="text-xl font-bold text-center mb-3 text-mellek-dark">{title}</h3>
      <p className="text-gray-600 text-center mb-6">{description}</p>
      <div className="flex justify-center">
        <Button asChild className="bg-mellek-primary hover:bg-mellek-secondary transition-all duration-300">
          <Link to={link}>Learn More</Link>
        </Button>
      </div>
    </div>
  );
};

export default ServiceCard;
