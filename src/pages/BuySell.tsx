import React, { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PropertyCard from '@/components/PropertyCard';
import PropertyMapView from '@/components/PropertyMapView';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Search, Plus, ChevronDown, Map, Grid2X2 } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from '@/hooks/use-toast';

interface Property {
  id: string;
  title: string;
  price: number;
  location: string;
  bedrooms: number;
  bathrooms: number;
  area: number;
  imageUrl: string;
  type: 'sale' | 'rent';
  propertyType: 'villa' | 'apartment' | 'house' | 'land';
  ownerName: string; ownerEmail: string;
}

const defaultProperties = [
  {
    id: '1',
    title: 'Modern Villa with Garden',
    price: 350000,
    location: 'New City, Downtown',
    bedrooms: 4,
    bathrooms: 3,
    area: 230,
    imageUrl: 'https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&q=80',    
    ownerName: 'John Doe',
    ownerEmail: 'john@example.com',
    type: 'sale' as const,
    propertyType: 'villa' as const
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
    ownerName: 'Jane Smith',
    ownerEmail: 'jane@example.com',
    type: 'rent' as const,
    propertyType: 'apartment' as const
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
    ownerName: 'Michael Brown',
    ownerEmail: 'michael@example.com',
    type: 'sale' as const,
    propertyType: 'house' as const
  },
  {
    id: '4',
    title: 'Cozy Studio Apartment',
    price: 1500,
    location: 'University District',
    bedrooms: 1,
    bathrooms: 1,
    area: 45,
    imageUrl: 'https://images.unsplash.com/photo-1493397212122-2b85dda8106b?auto=format&fit=crop&q=80',    
    ownerName: 'Emily White',
    ownerEmail: 'emily@example.com',
    type: 'rent' as const,
    propertyType: 'apartment' as const
  },
  {
    id: '5',
    title: 'Waterfront Property',
    price: 550000,
    location: 'Coastal Area',
    bedrooms: 4,
    bathrooms: 3,
    area: 280,
    imageUrl: 'https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&q=80',    
    ownerName: 'David Lee',
    ownerEmail: 'david@example.com',
    type: 'sale' as const,
    propertyType: 'house' as const
  },
  {
    id: '6',
    title: 'Downtown Loft',
    price: 2800,
    location: 'City Center',
    bedrooms: 2,
    bathrooms: 2,
    area: 110,
    imageUrl: 'https://images.unsplash.com/photo-1466442929976-97f336a657be?auto=format&fit=crop&q=80',    
    ownerName: 'Sophia Garcia',
    ownerEmail: 'sophia@example.com',
    type: 'rent' as const,
    propertyType: 'apartment' as const
  },
];
  
const BuySell = () => {
  const navigate = useNavigate();
  const [showFilters, setShowFilters] = useState(false);
  const [properties, setProperties] = useState(defaultProperties);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<'grid' | 'map'>('grid');
  
  useEffect(() => {
    const loadProperties = () => {
      try {
        setLoading(true);
        const userProperties = JSON.parse(localStorage.getItem('userProperties') || '[]');
        const allStoredProperties = [];
        
        for (let i = 0; i < localStorage.length; i++) {
          const key = localStorage.key(i);
          if (key && key.startsWith('property_')) {
            try {
              const propertyData = JSON.parse(localStorage.getItem(key) || '{}');
              if (propertyData && propertyData.id) {
                allStoredProperties.push(propertyData);
              }
            } catch (err) {
              console.error(`Error parsing property data for key ${key}:`, err);
            }
          }
        }
        
        const combinedProperties = [...userProperties, ...allStoredProperties];
        
        console.log('User properties loaded:', userProperties);
        console.log('All stored properties loaded:', allStoredProperties);
        console.log('Combined properties before deduplication:', combinedProperties);
        
        const uniqueProperties = combinedProperties.filter((property, index, self) => 
          index === self.findIndex(p => p.id === property.id)
        );
        
        if (uniqueProperties.length > 0) {
          const allProperties = [...uniqueProperties, ...defaultProperties];
          
          const finalProperties = allProperties.filter((property, index, self) => 
            index === self.findIndex(p => p.id === property.id)
          );
          
          setProperties(finalProperties);
          console.log('All properties after loading:', finalProperties);
        } else {
          setProperties(defaultProperties);
        }
        setLoading(false);
      } catch (error) {
        console.error('Error loading properties:', error);
        setProperties(defaultProperties);
        setLoading(false);
        toast({
          title: "Error",
          description: "There was an error loading your properties.",
          variant: "destructive"
        });
      }
    };

    loadProperties();
    
    window.addEventListener('storage', loadProperties);
    
    return () => {
      window.removeEventListener('storage', loadProperties);
    };
  }, []);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  const filteredProperties = properties.filter(property => {
    const searchLower = searchTerm.toLowerCase();
    return (
      property.title?.toLowerCase().includes(searchLower) ||
      property.location?.toLowerCase().includes(searchLower) ||
      property.propertyType?.toLowerCase().includes(searchLower)
    );
  });

  const handlePropertySelect = (propertyId: string) => {
    navigate(`/property/${propertyId}`);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow">
        <div className="bg-mellek-primary text-white py-12">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-3xl md:text-4xl font-bold mb-4 font-heading">
              Buy or Sell Properties
            </h1>
            <p className="text-xl max-w-2xl mx-auto">
              Browse through our listings or create your own to sell your property
            </p>
          </div>
        </div>
        
        <div className="bg-white py-6 shadow-md sticky top-16 z-40">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-grow">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input 
                  placeholder="Search by location, property type..."
                  className="pl-10"
                  value={searchTerm}
                  onChange={handleSearchChange}
                />
              </div>
              
              <div className="flex gap-2">
                <Button 
                  variant={viewMode === 'grid' ? 'default' : 'outline'}
                  size="icon"
                  onClick={() => setViewMode('grid')}
                  className="hidden sm:flex"
                >
                  <Grid2X2 className="h-4 w-4" />
                </Button>
                
                <Button 
                  variant={viewMode === 'map' ? 'default' : 'outline'}
                  size="icon"
                  onClick={() => setViewMode('map')}
                  className="hidden sm:flex"
                >
                  <Map className="h-4 w-4" />
                </Button>
                
                <Button 
                  variant="outline"
                  className="flex items-center gap-2"
                  onClick={() => setShowFilters(!showFilters)}
                >
                  Filters <ChevronDown className={`h-4 w-4 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
                </Button>
                
                <Button 
                  className="bg-mellek-primary hover:bg-mellek-secondary flex items-center gap-2" 
                  asChild
                >
                  <Link to="/list-property">
                    <Plus className="h-4 w-4" /> List Property
                  </Link>
                </Button>
              </div>
            </div>
            
            {showFilters && (
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-4 pt-4 border-t">
                <div>
                  <Label htmlFor="property-type">Property Type</Label>
                  <Select>
                    <SelectTrigger id="property-type">
                      <SelectValue placeholder="Any" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="any">Any</SelectItem>
                      <SelectItem value="house">House</SelectItem>
                      <SelectItem value="apartment">Apartment</SelectItem>
                      <SelectItem value="villa">Villa</SelectItem>
                      <SelectItem value="land">Land</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <Label htmlFor="price-range">Price Range</Label>
                  <Select>
                    <SelectTrigger id="price-range">
                      <SelectValue placeholder="Any" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="any">Any</SelectItem>
                      <SelectItem value="0-100000">$0 - $100,000</SelectItem>
                      <SelectItem value="100000-300000">$100,000 - $300,000</SelectItem>
                      <SelectItem value="300000-500000">$300,000 - $500,000</SelectItem>
                      <SelectItem value="500000+">$500,000+</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <Label htmlFor="bedrooms">Bedrooms</Label>
                  <Select>
                    <SelectTrigger id="bedrooms">
                      <SelectValue placeholder="Any" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="any">Any</SelectItem>
                      <SelectItem value="1">1+</SelectItem>
                      <SelectItem value="2">2+</SelectItem>
                      <SelectItem value="3">3+</SelectItem>
                      <SelectItem value="4">4+</SelectItem>
                      <SelectItem value="5">5+</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <Label htmlFor="listing-type">Listing Type</Label>
                  <Select>
                    <SelectTrigger id="listing-type">
                      <SelectValue placeholder="Any" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="any">Any</SelectItem>
                      <SelectItem value="sale">For Sale</SelectItem>
                      <SelectItem value="rent">For Rent</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            )}
            
            <div className="flex justify-center mt-4 sm:hidden">
              <div className="inline-flex rounded-md shadow-sm" role="group">
                <Button
                  variant={viewMode === 'grid' ? 'default' : 'outline'}
                  className="rounded-r-none"
                  onClick={() => setViewMode('grid')}
                >
                  <Grid2X2 className="h-4 w-4 mr-2" /> Grid
                </Button>
                <Button
                  variant={viewMode === 'map' ? 'default' : 'outline'}
                  className="rounded-l-none"
                  onClick={() => setViewMode('map')}
                >
                  <Map className="h-4 w-4 mr-2" /> Map
                </Button>
              </div>
            </div>
          </div>
        </div>
        
        <div className="container mx-auto px-4 py-12">
          {loading ? (
            <div className="text-center py-10">
              <h3 className="text-xl font-semibold text-gray-700">Loading properties...</h3>
            </div>
          ) : filteredProperties.length === 0 ? (
            <div className="text-center py-10">
              <h3 className="text-xl font-semibold text-gray-700">No properties found</h3>
              <p className="text-gray-500 mt-2">Try adjusting your search criteria</p>
              <Button 
                className="mt-4 bg-mellek-primary hover:bg-mellek-secondary" 
                asChild
              >
                <Link to="/list-property">
                  <Plus className="h-4 w-4 mr-2" /> Add your property
                </Link>
              </Button>
            </div>
          ) : viewMode === 'grid' ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProperties.map(property => (
                <PropertyCard key={`${property.id}-${property.ownerEmail}`} {...property} />
              ))}
            </div>
          ) : (
            <PropertyMapView 
              properties={filteredProperties} 
              onPropertySelect={handlePropertySelect} 
            />
          )}
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default BuySell;
