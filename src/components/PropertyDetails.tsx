
import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import PropertyCarousel from './PropertyCarousel';
import { Badge } from "@/components/ui/badge";
import { Bed, Bath, Ruler, MapPin, Building, LandPlot, Landmark } from 'lucide-react';
import MapboxMap from './MapboxMap';
import PropertyCardInterestButton from './PropertyCardInterestButton';
import PropertyMessageSystem from './PropertyMessageSystem';
import { Skeleton } from '@/components/ui/skeleton';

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
    type: 'sale' as const,
    propertyType: 'villa' as const,
    ownerName: 'John Doe',
    ownerEmail: 'john@example.com',
    description: 'A beautiful modern villa with a spacious garden, perfect for families. Located in the heart of the new city, this property offers a luxurious and comfortable living experience. The villa features high-end finishes, a fully equipped kitchen, and a large terrace with stunning views.',
    additionalImages: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1480074568708-e7b720bb3f09?auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&q=80'
    ],
    coordinates: { lat: 36.8065, lng: 10.1815 }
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
    description: 'A stunning apartment in the central district, offering breathtaking views of the city. This property is fully furnished and equipped with all the modern amenities you need for a comfortable stay. The building has a gym, a swimming pool, and 24/7 security.',
    additionalImages: [],
    coordinates: { lat: 36.8188, lng: 10.1660 }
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
    description: 'A spacious family home with a beautiful swimming pool and a large backyard. Located in a quiet and safe neighborhood, this property is perfect for families with children. The house has a modern kitchen, a large living room, and a two-car garage.',
    additionalImages: [],
    coordinates: { lat: 36.8300, lng: 10.1900 }
  }
];

const getPropertyTypeIcon = (propertyType: string) => {
  switch (propertyType) {
    case 'house':
      return <Building className="h-5 w-5 text-mellek-primary" />;
    case 'apartment':
      return <Building className="h-5 w-5 text-mellek-primary" />;
    case 'villa':
      return <Building className="h-5 w-5 text-mellek-primary" />;
    case 'land':
      return <LandPlot className="h-5 w-5 text-mellek-primary" />;
    case 'commercial':
      return <Landmark className="h-5 w-5 text-mellek-primary" />;
    default:
      return <Building className="h-5 w-5 text-mellek-primary" />;
  }
};

const PropertyDetails = () => {
  const { id } = useParams<{ id: string }>();
  const [property, setProperty] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const allProperties = [...defaultProperties, ...JSON.parse(localStorage.getItem('userProperties') || '[]')];
    const foundProperty = allProperties.find(p => p.id === id);
    setProperty(foundProperty);
    setLoading(false);
  }, [id]);

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Skeleton className="h-96 w-full mb-8" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2">
            <Skeleton className="h-8 w-3/4 mb-4" />
            <Skeleton className="h-6 w-1/2 mb-4" />
            <Skeleton className="h-20 w-full mb-4" />
            <Skeleton className="h-40 w-full" />
          </div>
          <div>
            <Skeleton className="h-64 w-full" />
          </div>
        </div>
      </div>
    );
  }

  if (!property) {
    return <div className="text-center py-16">Property not found.</div>;
  }

  const images = [property.imageUrl, ...property.additionalImages];

  return (
    <div className="bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <PropertyCarousel images={images} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2 bg-white p-6 rounded-lg shadow-md">
            <div className="flex justify-between items-start">
              <div>
                <h1 className="text-3xl font-bold text-mellek-dark mb-2">{property.title}</h1>
                <div className="flex items-center text-gray-500 mb-4">
                  <MapPin size={18} className="mr-2" />
                  <span>{property.location}</span>
                </div>
              </div>
              <Badge className={property.type === 'sale' ? 'bg-mellek-accent text-mellek-dark' : 'bg-mellek-secondary'}>
                {property.type === 'sale' ? 'For Sale' : 'For Rent'}
              </Badge>
            </div>

            <div className="text-4xl font-bold text-mellek-primary mb-6">
              ${property.price.toLocaleString()}
              {property.type === 'rent' && <span className="text-lg text-gray-500">/month</span>}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6 text-center">
              <div className="bg-gray-100 p-3 rounded-lg">
                <Bed className="mx-auto h-6 w-6 text-mellek-primary mb-1" />
                <p className="font-semibold">{property.bedrooms}</p>
                <p className="text-sm text-gray-600">Bedrooms</p>
              </div>
              <div className="bg-gray-100 p-3 rounded-lg">
                <Bath className="mx-auto h-6 w-6 text-mellek-primary mb-1" />
                <p className="font-semibold">{property.bathrooms}</p>
                <p className="text-sm text-gray-600">Bathrooms</p>
              </div>
              <div className="bg-gray-100 p-3 rounded-lg">
                <Ruler className="mx-auto h-6 w-6 text-mellek-primary mb-1" />
                <p className="font-semibold">{property.area} m²</p>
                <p className="text-sm text-gray-600">Area</p>
              </div>
              <div className="bg-gray-100 p-3 rounded-lg">
                <div className="mx-auto h-6 w-6 flex items-center justify-center mb-1">
                  {getPropertyTypeIcon(property.propertyType)}
                </div>
                <p className="font-semibold capitalize">{property.propertyType}</p>
                <p className="text-sm text-gray-600">Type</p>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-mellek-dark mb-3">About this property</h2>
              <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">{property.description}</p>
            </div>

            <div className="mt-8">
              <h3 className="text-xl font-semibold mb-4">Location</h3>
              <div className="h-64 w-full rounded-lg overflow-hidden border">
                <MapboxMap 
                  lat={property.coordinates.lat} 
                  lng={property.coordinates.lng} 
                  interactive={false} 
                />
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-4">Actions</h3>
              <div className="flex flex-col space-y-3">
                <PropertyCardInterestButton propertyId={property.id} />
                <PropertyMessageSystem 
                  propertyId={property.id}
                  propertyTitle={property.title}
                  ownerId={property.ownerEmail}
                  ownerName={property.ownerName}
                />
              </div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-4">Owner Information</h3>
              <p className="text-gray-700">Contact <span className="font-bold">{property.ownerName}</span> for more details.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetails;
