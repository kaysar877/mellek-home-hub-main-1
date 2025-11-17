import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PropertyMap from '@/components/PropertyMap';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { AspectRatio } from '@/components/ui/aspect-ratio';
import { Bed, Bath, Square, MapPin, Phone, Heart, Calendar, Share2 } from 'lucide-react';
import PropertyMessageSystem from '@/components/PropertyMessageSystem';
import { toast } from '@/hooks/use-toast';
import OpenStreetMap from '@/components/OpenStreetMap';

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
    description: 'Luxurious modern villa featuring spacious living areas, a private garden, and high-end finishes throughout. Perfect for families looking for comfort and elegance.',
    amenities: ['Modern Design', 'Private Garden', 'Smart Home System', 'Spacious Rooms'],
    additionalImages: [
      'https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&q=80'
    ],
    type: 'sale',
    propertyType: 'villa',
    ownerPhone: '+1234567890',
    ownerEmail: 'owner@example.com'
  },
];

const PropertyDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [property, setProperty] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [allPropertyImages, setAllPropertyImages] = useState<string[]>([]);
  const [showContact, setShowContact] = useState<boolean>(false);
  const [isFavorite, setIsFavorite] = useState<boolean>(false);
  const [mapType, setMapType] = useState<'mapbox' | 'osm'>('mapbox');
  
  useEffect(() => {
    const favorites = JSON.parse(localStorage.getItem('favoriteProperties') || '[]');
    setIsFavorite(favorites.includes(id));
  }, [id]);

  useEffect(() => {
    window.scrollTo(0, 0);
    
    const findProperty = () => {
      setLoading(true);
      
      try {
        const propertyKey = `property_${id}`;
        const specificProperty = localStorage.getItem(propertyKey);
        
        if (specificProperty) {
          const propertyData = JSON.parse(specificProperty);
          console.log('Found property directly:', propertyData);
          
          let mainImageUrl = propertyData.imageUrl;
          let additionalImgs = propertyData.additionalImages || [];
          
          if (propertyData.imageIsReference && propertyData.imageUrl) {
            const storedImage = localStorage.getItem(propertyData.imageUrl);
            if (storedImage) {
              mainImageUrl = storedImage;
            }
          }
          
          if (propertyData.additionalImagesAreReferences && additionalImgs.length > 0) {
            additionalImgs = additionalImgs.map((imgRef: string) => {
              const storedImg = localStorage.getItem(imgRef);
              return storedImg || imgRef;
            });
          }
          
          const completeProperty = {
            ...propertyData,
            imageUrl: mainImageUrl,
            additionalImages: additionalImgs,
            description: propertyData.description || 'No description provided.',
            amenities: propertyData.amenities || ['Modern Design', 'Well-maintained', 'Great Location'],
            ownerPhone: propertyData.ownerPhone || '+1234567890',
            latitude: propertyData.latitude || 36.8065,
            longitude: propertyData.longitude || 10.1815,
          };
          
          const allImages = [completeProperty.imageUrl, ...completeProperty.additionalImages].filter(Boolean);
          setAllPropertyImages(allImages);
          
          setProperty(completeProperty);
          setLoading(false);
          return;
        }
        
        const userProperties = JSON.parse(localStorage.getItem('userProperties') || '[]');
        console.log('User properties:', userProperties);
        
        const userProperty = userProperties.find((p: any) => p.id === id);
        
        if (userProperty) {
          console.log('Found in user properties:', userProperty);
          
          const completeProperty = {
            ...userProperty,
            description: userProperty.description || 'No description provided.',
            amenities: userProperty.amenities || ['Modern Design', 'Well-maintained', 'Great Location'],
            additionalImages: userProperty.additionalImages || [],
            ownerPhone: userProperty.ownerPhone || '+1234567890',
            latitude: userProperty.latitude || 36.8065,
            longitude: userProperty.longitude || 10.1815,
          };
          
          const allImages = [completeProperty.imageUrl, ...completeProperty.additionalImages].filter(Boolean);
          setAllPropertyImages(allImages);
          
          setProperty(completeProperty);
          setLoading(false);
          
          localStorage.setItem(`property_${id}`, JSON.stringify(completeProperty));
          
          return;
        }
        
        const defaultProperty = defaultProperties.find(p => p.id === id);
        
        if (defaultProperty) {
          console.log('Found in default properties:', defaultProperty);
          
          const allImages = [defaultProperty.imageUrl, ...defaultProperty.additionalImages].filter(Boolean);
          setAllPropertyImages(allImages);
          
          setProperty(defaultProperty);
          setLoading(false);
          
          localStorage.setItem(`property_${id}`, JSON.stringify(defaultProperty));
          
          return;
        }
        
        console.log('Property not found');
        setProperty(null);
        setLoading(false);
      } catch (error) {
        console.error('Error finding property:', error);
        
        const defaultProperty = defaultProperties.find(p => p.id === id);
        if (defaultProperty) {
          const allImages = [defaultProperty.imageUrl, ...defaultProperty.additionalImages].filter(Boolean);
          setAllPropertyImages(allImages);
          
          setProperty(defaultProperty);
        } else {
          setProperty(null);
        }
        setLoading(false);
      }
    };
    
    findProperty();
  }, [id]);

  const toggleFavorite = () => {
    const favorites = JSON.parse(localStorage.getItem('favoriteProperties') || '[]');
    
    if (isFavorite) {
      const updatedFavorites = favorites.filter((favId: string) => favId !== id);
      localStorage.setItem('favoriteProperties', JSON.stringify(updatedFavorites));
      setIsFavorite(false);
      toast({
        title: "Removed from favorites",
        description: "Property removed from your favorites list",
      });
    } else {
      favorites.push(id);
      localStorage.setItem('favoriteProperties', JSON.stringify(favorites));
      setIsFavorite(true);
      toast({
        title: "Added to favorites",
        description: "Property added to your favorites list",
      });
    }
  };

  const shareProperty = () => {
    const url = window.location.href;
    
    if (navigator.share) {
      navigator.share({
        title: property?.title || 'Check out this property',
        text: 'I found this interesting property on Mellek Estate',
        url: url
      })
      .catch(error => {
        console.error('Error sharing:', error);
        navigator.clipboard.writeText(url);
        toast({
          title: "Link copied",
          description: "Property link copied to clipboard",
        });
      });
    } else {
      navigator.clipboard.writeText(url);
      toast({
        title: "Link copied",
        description: "Property link copied to clipboard",
      });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-grow flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-mellek-primary mx-auto mb-4"></div>
            <h3 className="text-xl font-medium text-gray-900">Loading property details...</h3>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (!property) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-grow flex items-center justify-center">
          <div className="text-center px-4">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Property Not Found</h2>
            <p className="text-gray-600 mb-6">The property you are looking for does not exist or has been removed.</p>
            <Button asChild className="bg-mellek-primary hover:bg-mellek-secondary">
              <a href="/buy-sell">Browse other properties</a>
            </Button>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">{property.title}</h1>
            <p className="text-lg text-gray-600 flex items-center mt-1">
              <MapPin className="h-4 w-4 mr-1" /> {property.location}
            </p>
          </div>
          
          <div className="flex items-center space-x-4 mt-4 md:mt-0">
            <Button 
              variant="outline" 
              size="sm" 
              className={`flex items-center gap-2 ${isFavorite ? 'text-red-500' : ''}`}
              onClick={toggleFavorite}
            >
              <Heart className={`h-4 w-4 ${isFavorite ? 'fill-current' : ''}`} />
              {isFavorite ? 'Saved' : 'Save'}
            </Button>
            
            <Button 
              variant="outline" 
              size="sm" 
              className="flex items-center gap-2"
              onClick={shareProperty}
            >
              <Share2 className="h-4 w-4" />
              Share
            </Button>
          </div>
        </div>
        
        <div className="mb-8">
          <Carousel className="w-full">
            <CarouselContent>
              {allPropertyImages.map((image, index) => (
                <CarouselItem key={index}>
                  <AspectRatio ratio={16 / 9}>
                    <img 
                      src={image} 
                      alt={`Property image ${index + 1}`} 
                      className="rounded-lg object-cover w-full h-full"
                    />
                  </AspectRatio>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-2" />
            <CarouselNext className="right-2" />
          </Carousel>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm border p-6 mb-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-mellek-primary">
                  {property.type === 'rent' 
                    ? `$${property.price}/month` 
                    : `$${property.price.toLocaleString()}`
                  }
                </h2>
                <Badge variant="outline" className="text-sm">
                  {property.type === 'rent' ? 'For Rent' : 'For Sale'}
                </Badge>
              </div>
              
              <div className="flex flex-wrap gap-4 mb-6">
                <div className="flex items-center">
                  <Bed className="h-5 w-5 mr-2 text-gray-500" />
                  <span>{property.bedrooms} {property.bedrooms === 1 ? 'Bedroom' : 'Bedrooms'}</span>
                </div>
                <div className="flex items-center">
                  <Bath className="h-5 w-5 mr-2 text-gray-500" />
                  <span>{property.bathrooms} {property.bathrooms === 1 ? 'Bathroom' : 'Bathrooms'}</span>
                </div>
                <div className="flex items-center">
                  <Square className="h-5 w-5 mr-2 text-gray-500" />
                  <span>{property.area} m²</span>
                </div>
              </div>
              
              <div className="mb-6">
                <h3 className="text-lg font-semibold mb-3">Description</h3>
                <p className="text-gray-700 whitespace-pre-line">{property.description}</p>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold mb-3">Features & Amenities</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {property.amenities?.map((amenity: string, index: number) => (
                    <div key={index} className="flex items-center">
                      <div className="w-2 h-2 bg-mellek-primary rounded-full mr-2"></div>
                      <span className="text-gray-700">{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-lg shadow-sm border p-6 mb-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold">Location</h3>
                {property && property.latitude && property.longitude && (
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={() => setMapType(prev => prev === 'mapbox' ? 'osm' : 'mapbox')}
                    className="text-xs"
                  >
                    {mapType === 'mapbox' ? 'Switch to OpenStreetMap' : 'Switch to Mapbox'}
                  </Button>
                )}
              </div>
              <div className="h-[300px] w-full">
                {property && property.latitude && property.longitude ? (
                  mapType === 'mapbox' ? (
                    <PropertyMap 
                      address={property.location} 
                      interactive={false}
                      lat={property.latitude}
                      lng={property.longitude}
                    />
                  ) : (
                    <OpenStreetMap
                      latitude={property.latitude}
                      longitude={property.longitude}
                      zoom={14}
                      height="300px"
                      showMarker={true}
                    />
                  )
                ) : (
                  <div className="flex items-center justify-center h-full bg-gray-100 rounded-lg">
                    <p className="text-gray-500">Location information not available</p>
                  </div>
                )}
              </div>
              {property && property.location && (
                <p className="mt-2 text-sm text-gray-600 flex items-center">
                  <MapPin className="h-4 w-4 mr-1 text-gray-400" />
                  {property.location}
                </p>
              )}
            </div>
          </div>
          
          <div className="lg:col-span-1">
            <Card className="p-6 shadow-sm">
              <h3 className="text-lg font-semibold mb-4">Contact the Owner</h3>
              
              <Button 
                className="w-full mb-4 bg-mellek-primary hover:bg-mellek-secondary flex items-center justify-center gap-2"
                onClick={() => setShowContact(!showContact)}
              >
                <Phone className="h-4 w-4" />
                {showContact ? 'Hide Contact' : 'Show Contact'}
              </Button>
              
              {showContact && (
                <div className="mb-4 p-3 bg-gray-50 rounded-md text-center">
                  <p className="font-semibold">{property.ownerPhone}</p>
                </div>
              )}
              
              <Button 
                variant="outline" 
                className="w-full flex items-center justify-center gap-2"
                asChild
              >
                <a href={`tel:${property.ownerPhone}`}>
                  <Phone className="h-4 w-4" />
                  Call Now
                </a>
              </Button>
              
              <div className="mt-6 pt-6 border-t">
                <h3 className="text-lg font-semibold mb-4">Message the Owner</h3>
                <PropertyMessageSystem 
                  propertyId={property.id} 
                  propertyTitle={property.title}
                  ownerId={property.ownerEmail || 'owner@example.com'}
                  ownerName={property.ownerName || 'Property Owner'}
                />
              </div>
            </Card>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default PropertyDetails;
