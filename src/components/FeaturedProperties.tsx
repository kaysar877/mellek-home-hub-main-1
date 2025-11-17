import React, { useEffect, useState } from 'react';
import PropertyCard from './PropertyCard';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { toast } from '@/hooks/use-toast';

// Mock data for default featured properties
const defaultFeaturedProperties = [
  {
    id: '1',
    title: 'Modern Villa with Garden',
    price: 350000,
    location: 'New City, Downtown',
    bedrooms: 4,
    bathrooms: 3,
    area: 230,
    imageUrl: 'https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&q=80',
    type: 'sale' as const,
    propertyType: 'villa' as const,
    ownerName: 'John Doe',
    ownerEmail: 'john@example.com',
    additionalImages: []
  },
  {
    id: '2',
    title: 'Luxury Apartment with View',
    price: 2200,
    location: 'Central District',
    bedrooms: 2,
    bathrooms: 2,
    area: 95,
    imageUrl: 'https://images.unsplash.com/photo-1721322800607-8c38375eef04?auto=format&fit=crop&q=80',
    type: 'rent' as const,
    propertyType: 'apartment' as const,
    ownerName: 'Jane Smith',
    ownerEmail: 'jane@example.com',
    additionalImages: []
  },
  {
    id: '3',
    title: 'Family Home with Pool',
    price: 420000,
    location: 'Suburb Area',
    bedrooms: 5,
    bathrooms: 3,
    area: 320,
    imageUrl: 'https://images.unsplash.com/photo-1466442929976-97f336a657be?auto=format&fit=crop&q=80',
    type: 'sale' as const,
    propertyType: 'house' as const,
    ownerName: 'Michael Brown',
    ownerEmail: 'michael@example.com',
    additionalImages: []
  }
];

const FeaturedProperties = () => {
  const [featuredProperties, setFeaturedProperties] = useState(defaultFeaturedProperties);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadFeaturedProperties = () => {
      try {
        setLoading(true);
        // Get user-added properties from localStorage
        const userProperties = JSON.parse(localStorage.getItem('userProperties') || '[]');
        
        // Get properties from other users from localStorage
        const allStoredProperties = [];
        
        // Scan localStorage for any property data
        for (let i = 0; i < localStorage.length; i++) {
          const key = localStorage.key(i);
          if (key && key.startsWith('property_')) {
            try {
              const propertyData = JSON.parse(localStorage.getItem(key) || '{}');
              if (propertyData && propertyData.id) {
                // Add to our collection if it's a valid property object
                allStoredProperties.push(propertyData);
              }
            } catch (err) {
              console.error(`Error parsing property data for key ${key}:`, err);
            }
          }
        }
        
        // Combine properties from different sources
        const combinedProperties = [...userProperties, ...allStoredProperties];
        
        console.log('FeaturedProperties - User properties loaded:', userProperties);
        console.log('FeaturedProperties - All stored properties loaded:', allStoredProperties);
        
        // Remove any duplicates by ID
        const uniqueProperties = combinedProperties.filter((property, index, self) => 
          index === self.findIndex(p => p.id === property.id)
        );
        
        if (uniqueProperties.length > 0) {
          // Sort by date if available (newest first) or take the latest added
          const sortedProperties = uniqueProperties.sort((a, b) => {
            if (a.createdAt && b.createdAt) {
              return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
            }
            return 0;
          });
          
          // Check for duplicates before merging with default properties
          const existingIds = new Set(sortedProperties.map(prop => prop.id));
          const uniqueDefaultProperties = defaultFeaturedProperties.map(prop => {
            let newId = prop.id;
            let counter = 1;
            while (existingIds.has(newId)) {
              newId = `${prop.id}_${counter}`;
              counter++;
            }
            existingIds.add(newId);
            return { ...prop, id: newId };
          });
          
          // Take up to 3 of the most recent properties
          const recentProperties = sortedProperties.slice(0, 3);
          
          // If we have fewer than 3 properties, fill with default properties
          const updatedFeaturedProperties = [
            ...recentProperties,
            ...uniqueDefaultProperties.slice(0, 3 - recentProperties.length)
          
          ];
          setFeaturedProperties(updatedFeaturedProperties);
        }else{
          setFeaturedProperties(defaultFeaturedProperties);
        }
        setLoading(false);
      } catch (error) {
        console.error('Error loading featured properties:', error);
        setLoading(false);
        toast({
          title: "Error",
          description: "There was an error loading featured properties.",
          variant: "destructive"
        });
      }
    };

    loadFeaturedProperties();
    
    // Add event listener for storage changes
    window.addEventListener('storage', loadFeaturedProperties);
    
    // Also set up an interval to check for new properties
    const interval = setInterval(loadFeaturedProperties, 2000);
    
    // Clean up
    return () => {
      window.removeEventListener('storage', loadFeaturedProperties);
      clearInterval(interval);
    };
  }, []);

  return (
    <section className="py-8 md:py-16">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 md:mb-12">
          <div>
            <h2 className="text-2xl md:text-4xl font-bold text-mellek-dark font-heading animate-fade-in">
              Featured Properties
            </h2>
            <p className="text-gray-600 mt-2 animate-slide-up">
              Discover our handpicked selection of exceptional properties
            </p>
          </div>
          <Button asChild className="mt-4 md:mt-0 bg-mellek-primary hover:bg-mellek-secondary animate-bounce">
            <Link to="/buy-sell">View All Properties</Link>
          </Button>
        </div>
        
        {loading ? (
          <div className="text-center py-10">
            <h3 className="text-xl font-semibold text-gray-700">Loading featured properties...</h3>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
            {featuredProperties.map(property => (
              <PropertyCard key={property.id} {...property} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default FeaturedProperties;
