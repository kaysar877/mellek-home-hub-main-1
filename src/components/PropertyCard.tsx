
import React from 'react';
import { Link } from 'react-router-dom';
import { Badge } from "@/components/ui/badge";
import { Bed, Bath, Ruler, MapPin, Home, Building, Landmark, LandPlot } from 'lucide-react';
import PropertyCardInterestButton from './PropertyCardInterestButton';
import PropertyMessageSystem from './PropertyMessageSystem';

interface PropertyCardProps {
  id: string;
  title: string;
  price: number;
  location: string;
  bedrooms: number;
  bathrooms: number;
  area: number;
  imageUrl: string;
  type: 'sale' | 'rent';
  propertyType: 'house' | 'apartment' | 'villa' | 'land' | 'commercial';
  ownerName?: string;
  ownerEmail?: string;
}

// Property type icon mapping
const getPropertyTypeIcon = (propertyType: string) => {
  switch (propertyType) {
    case 'house':
      return <Home className="h-4 w-4 text-mellek-primary" />;
    case 'apartment':
      return <Building className="h-4 w-4 text-mellek-primary" />;
    case 'villa':
      return <Building className="h-4 w-4 text-mellek-primary" />;
    case 'land':
      return <LandPlot className="h-4 w-4 text-mellek-primary" />;
    case 'commercial':
      return <Landmark className="h-4 w-4 text-mellek-primary" />;
    default:
      return <Home className="h-4 w-4 text-mellek-primary" />;
  }
};

const PropertyCard: React.FC<PropertyCardProps> = ({
  id,
  title,
  price,
  location,
  bedrooms,
  bathrooms,
  area,
  imageUrl,
  type,
  propertyType = 'house', // Default to house if not specified
  ownerName = 'Property Owner',
  ownerEmail = 'owner@example.com'
}) => {
  const PropertyTypeIcon = getPropertyTypeIcon(propertyType);
  
  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 h-full hover-lift group animate-slide-up">
      <Link to={`/property/${id}`} className="block">
        <div className="relative h-48 overflow-hidden">
          <img 
            src={imageUrl} 
            alt={title} 
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <Badge 
            className={`absolute top-3 left-3 transition-all duration-300 ${
              type === 'sale' ? 'bg-mellek-accent text-mellek-dark' : 'bg-mellek-secondary'
            } group-hover:translate-y-1`}
          >
            {type === 'sale' ? 'For Sale' : 'For Rent'}
          </Badge>
          <Badge 
            className="absolute top-3 right-3 transition-all duration-300 bg-white text-mellek-dark group-hover:translate-y-1"
          >
            <div className="flex items-center gap-1">
              {PropertyTypeIcon}
              <span className="capitalize">{propertyType}</span>
            </div>
          </Badge>
        </div>
        
        <div className="p-4">
          <h3 className="font-bold text-lg mb-1 text-mellek-dark truncate transition-colors duration-300 group-hover:text-mellek-primary">{title}</h3>
          <p className="text-mellek-primary font-semibold text-xl mb-2 transition-all duration-300 group-hover:scale-105 origin-left">
            ${price.toLocaleString()}
            {type === 'rent' && <span className="text-sm text-gray-500">/month</span>}
          </p>
          
          <div className="flex items-center mb-3 text-gray-500">
            <MapPin size={16} className="mr-1 transition-transform duration-300 group-hover:text-mellek-accent" />
            <p className="text-sm truncate transition-colors duration-300 group-hover:text-mellek-accent">{location}</p>
          </div>
          
          <div className="flex justify-between pt-3 border-t border-gray-100">
            <div className="flex items-center text-gray-700 transition-all duration-300 group-hover:text-mellek-primary">
              <Bed size={16} className="mr-1" />
              <span className="text-sm">{bedrooms} Bed</span>
            </div>
            <div className="flex items-center text-gray-700 transition-all duration-300 group-hover:text-mellek-primary">
              <Bath size={16} className="mr-1" />
              <span className="text-sm">{bathrooms} Bath</span>
            </div>
            <div className="flex items-center text-gray-700 transition-all duration-300 group-hover:text-mellek-primary">
              <Ruler size={16} className="mr-1" />
              <span className="text-sm">{area} m²</span>
            </div>
          </div>
        </div>
      </Link>
      
      {/* Property Actions */}
      <div className="px-4 pb-3 flex justify-end space-x-1">
        <PropertyCardInterestButton propertyId={id} compact />
        <PropertyMessageSystem 
          propertyId={id}
          propertyTitle={title}
          ownerId={ownerEmail}
          ownerName={ownerName}
          compact
        />
      </div>
    </div>
  );
};

export default PropertyCard;
