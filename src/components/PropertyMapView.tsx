import React, { useState, useEffect } from 'react';
import MapboxMap from './MapboxMap';
import OpenStreetMap from './OpenStreetMap';
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { MapPin, Layers, List, Map as MapIcon } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

interface Property {
  id: string;
  title: string;
  price: number;
  location: string;
  latitude?: number;
  longitude?: number;
  type: 'sale' | 'rent';
}

interface PropertyMapViewProps {
  properties: Property[];
  onPropertySelect: (propertyId: string) => void;
}

const PropertyMapView: React.FC<PropertyMapViewProps> = ({
  properties,
  onPropertySelect
}) => {
  const [viewMode, setViewMode] = useState<'map' | 'list'>('map');
  const [locationFilter, setLocationFilter] = useState<string>('all');
  const [filteredProperties, setFilteredProperties] = useState<Property[]>(properties);
  const [locations, setLocations] = useState<string[]>([]);
  const [mapType, setMapType] = useState<'mapbox' | 'osm'>('mapbox');
  
  useEffect(() => {
    const extractLocations = () => {
      const uniqueLocations = new Set<string>();
      
      properties.forEach(property => {
        if (property.location) {
          const locationParts = property.location.split(',');
          if (locationParts.length >= 2) {
            const locationKey = locationParts[1].trim();
            uniqueLocations.add(locationKey);
          } else {
            uniqueLocations.add(property.location.trim());
          }
        }
      });
      
      setLocations(Array.from(uniqueLocations).sort());
    };
    
    extractLocations();
  }, [properties]);
  
  useEffect(() => {
    if (locationFilter === 'all') {
      setFilteredProperties(properties);
    } else {
      const filtered = properties.filter(property => 
        property.location && property.location.includes(locationFilter)
      );
      setFilteredProperties(filtered);
    }
  }, [locationFilter, properties]);
  
  const handleMarkerClick = (propertyId: string) => {
    onPropertySelect(propertyId);
  };
  
  const mapMarkers = filteredProperties
    .filter(property => property.latitude && property.longitude)
    .map(property => ({
      id: property.id,
      lat: property.latitude!,
      lng: property.longitude!,
      title: property.title,
      price: property.price,
      type: property.type
    }));
  
  const getMapCenter = () => {
    if (mapMarkers.length === 0) return null;
    
    if (mapMarkers.length === 1) {
      return { lat: mapMarkers[0].lat, lng: mapMarkers[0].lng };
    }
    
    const sumLat = mapMarkers.reduce((sum, marker) => sum + marker.lat, 0);
    const sumLng = mapMarkers.reduce((sum, marker) => sum + marker.lng, 0);
    
    return {
      lat: sumLat / mapMarkers.length,
      lng: sumLng / mapMarkers.length
    };
  };
  
  const mapCenter = getMapCenter();
  
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="p-4 border-b">
        <div className="flex flex-col sm:flex-row justify-between space-y-3 sm:space-y-0">
          <div>
            <h2 className="text-lg font-semibold">Property Locations</h2>
            <p className="text-sm text-gray-500">
              {filteredProperties.length} properties found
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2">
            <div>
              <Label htmlFor="location-filter" className="sr-only">Filter by Location</Label>
              <Select value={locationFilter} onValueChange={setLocationFilter}>
                <SelectTrigger id="location-filter" className="w-full sm:w-[180px]">
                  <SelectValue placeholder="All Locations" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Locations</SelectItem>
                  {locations.map(location => (
                    <SelectItem key={location} value={location}>{location}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div className="flex space-x-1">
              <Button
                variant={viewMode === 'map' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('map')}
                className="flex-1 sm:flex-auto"
              >
                <MapPin className="h-4 w-4 mr-1" />
                Map
              </Button>
              <Button
                variant={viewMode === 'list' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('list')}
                className="flex-1 sm:flex-auto"
              >
                <List className="h-4 w-4 mr-1" />
                List
              </Button>
              {viewMode === 'map' && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setMapType(mapType === 'mapbox' ? 'osm' : 'mapbox')}
                  className="flex-1 sm:flex-auto"
                >
                  <MapIcon className="h-4 w-4 mr-1" />
                  {mapType === 'mapbox' ? 'OSM' : 'Mapbox'}
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
      
      {viewMode === 'map' ? (
        <div>
          {mapMarkers.length > 0 ? (
            mapType === 'mapbox' ? (
              <MapboxMap
                lat={mapCenter?.lat}
                lng={mapCenter?.lng}
                markers={mapMarkers}
                height="600px"
                onMarkerClick={handleMarkerClick}
              />
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2 p-2" style={{ maxHeight: '600px', overflowY: 'auto' }}>
                {mapMarkers.map(marker => (
                  <div 
                    key={marker.id} 
                    className="border rounded overflow-hidden cursor-pointer hover:border-blue-500 transition-colors"
                    onClick={() => handleMarkerClick(marker.id)}
                  >
                    <OpenStreetMap
                      latitude={marker.lat}
                      longitude={marker.lng}
                      zoom={15}
                      height="200px"
                      showMarker={true}
                    />
                    <div className="p-2">
                      <h3 className="font-medium truncate">{marker.title}</h3>
                      <div className="flex justify-between items-center mt-1">
                        <span className="text-sm text-gray-500">{marker.type === 'rent' ? 'For Rent' : 'For Sale'}</span>
                        <span className="font-bold text-mellek-primary">${marker.price.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )
          ) : (
            <div className="p-8 text-center">
              <MapPin className="h-12 w-12 text-gray-300 mx-auto mb-3" />
              <h3 className="text-lg font-medium mb-1">No properties with location data</h3>
              <p className="text-gray-500 mb-4">
                The selected properties don't have location coordinates.
              </p>
              <Button onClick={() => setLocationFilter('all')}>
                Show All Locations
              </Button>
            </div>
          )}
        </div>
      ) : (
        <div className="divide-y max-h-[600px] overflow-y-auto">
          {filteredProperties.length > 0 ? filteredProperties.map(property => (
            <div 
              key={property.id} 
              className="p-4 hover:bg-gray-50 transition-colors cursor-pointer"
              onClick={() => onPropertySelect(property.id)}
            >
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-medium">{property.title}</h3>
                  <div className="flex items-center text-gray-500 text-sm mt-1">
                    <MapPin className="h-3.5 w-3.5 mr-1" />
                    <span>{property.location}</span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="font-bold text-mellek-primary">
                    ${property.price.toLocaleString()}
                  </span>
                  <div className="text-xs text-gray-500 mt-1">
                    {property.type === 'rent' ? 'For Rent' : 'For Sale'}
                  </div>
                </div>
              </div>
            </div>
          )) : (
            <div className="p-8 text-center">
              <Layers className="h-12 w-12 text-gray-300 mx-auto mb-3" />
              <h3 className="text-lg font-medium mb-1">No properties found</h3>
              <p className="text-gray-500 mb-4">
                Try changing your location filter to see more properties.
              </p>
              <Button onClick={() => setLocationFilter('all')}>
                Show All Properties
              </Button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default PropertyMapView;
