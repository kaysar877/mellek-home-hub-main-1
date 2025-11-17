
import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import locationManager from '@/utils/LocationManager';
import { Skeleton } from '@/components/ui/skeleton';

// Fix for default marker icon issue in Leaflet with webpack
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

// Fix for default marker icon in Leaflet
let DefaultIcon = L.icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
});

// Apply the default icon to all markers
L.Marker.prototype.options.icon = DefaultIcon;

// Component to update map view when props change
const MapUpdater = ({ center, zoom }: { center: [number, number]; zoom: number }) => {
  const map = useMap();
  
  useEffect(() => {
    map.setView(center, zoom);
  }, [center, zoom, map]);
  
  return null;
};

interface PropertyMapProps {
  address?: string;
  interactive?: boolean;
  height?: string;
  lat?: number;
  lng?: number;
  onLocationSelect?: (location: { address: string; coordinates: { lat: number; lng: number } }) => void;
}

const PropertyMap: React.FC<PropertyMapProps> = ({
  address,
  interactive = false,
  height = '400px',
  lat,
  lng,
  onLocationSelect
}) => {
  const [loading, setLoading] = useState<boolean>(true);
  const [coordinates, setCoordinates] = useState<[number, number]>([36.8065, 10.1815]); // Default to Tunisia
  const [mapZoom, setMapZoom] = useState<number>(13);
  const [locationAddress, setLocationAddress] = useState<string>(address || 'Location');
  
  useEffect(() => {
    const getCoordinates = async () => {
      setLoading(true);
      
      // If lat and lng are directly provided, use them
      if (lat !== undefined && lng !== undefined) {
        setCoordinates([lat, lng]);
        setLoading(false);
        return;
      }
      
      // Otherwise try to geocode the address
      if (address) {
        try {
          const coords = await locationManager.geocodeAddress(address);
          
          if (coords) {
            setCoordinates([coords.lat, coords.lng]);
          }
        } catch (error) {
          console.error('Error getting coordinates:', error);
        }
      }
      
      setLoading(false);
    };
    
    getCoordinates();
  }, [address, lat, lng]);
  
  const handleMapClick = async (e: L.LeafletMouseEvent) => {
    if (!interactive || !onLocationSelect) return;
    
    const { lat, lng } = e.latlng;
    setCoordinates([lat, lng]);
    
    try {
      const locationInfo = await locationManager.reverseGeocode({ lat, lng });
      
      let formattedAddress = `Location at ${lat.toFixed(6)}, ${lng.toFixed(6)}`;
      
      if (locationInfo) {
        formattedAddress = `${locationInfo.neighborhood ? locationInfo.neighborhood + ', ' : ''}${locationInfo.district ? locationInfo.district + ', ' : ''}${locationInfo.city ? locationInfo.city + ', ' : ''}${locationInfo.country || ''}`;
      }
      
      setLocationAddress(formattedAddress);
      
      onLocationSelect({
        address: formattedAddress,
        coordinates: { lat, lng }
      });
    } catch (error) {
      console.error('Error in reverse geocoding:', error);
      
      onLocationSelect({
        address: `Location at ${lat.toFixed(6)}, ${lng.toFixed(6)}`,
        coordinates: { lat, lng }
      });
    }
  };
  
  if (loading) {
    return <Skeleton className="w-full h-[400px] rounded-md" style={{ height }} />;
  }
  
  return (
    <MapContainer
      center={coordinates}
      zoom={mapZoom}
      style={{ height, width: '100%' }}
      className="rounded-md z-0"
      zoomControl={true}
      attributionControl={true}
      onClick={interactive ? handleMapClick : undefined}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      
      <Marker 
        position={coordinates}
        draggable={interactive}
        eventHandlers={
          interactive && onLocationSelect
            ? {
                dragend: async (e) => {
                  const marker = e.target;
                  const position = marker.getLatLng();
                  setCoordinates([position.lat, position.lng]);
                  
                  try {
                    const locationInfo = await locationManager.reverseGeocode({ 
                      lat: position.lat, 
                      lng: position.lng 
                    });
                    
                    let formattedAddress = `Location at ${position.lat.toFixed(6)}, ${position.lng.toFixed(6)}`;
                    
                    if (locationInfo) {
                      formattedAddress = `${locationInfo.neighborhood ? locationInfo.neighborhood + ', ' : ''}${locationInfo.district ? locationInfo.district + ', ' : ''}${locationInfo.city ? locationInfo.city + ', ' : ''}${locationInfo.country || ''}`;
                    }
                    
                    setLocationAddress(formattedAddress);
                    
                    onLocationSelect({
                      address: formattedAddress,
                      coordinates: { lat: position.lat, lng: position.lng }
                    });
                  } catch (error) {
                    console.error('Error in reverse geocoding:', error);
                    
                    onLocationSelect({
                      address: `Location at ${position.lat.toFixed(6)}, ${position.lng.toFixed(6)}`,
                      coordinates: { lat: position.lat, lng: position.lng }
                    });
                  }
                }
              }
            : undefined
        }
      >
        <Popup>
          <div className="text-sm">
            <strong>{locationAddress}</strong>
            <div className="text-xs text-gray-500 mt-1">
              {coordinates[0].toFixed(6)}, {coordinates[1].toFixed(6)}
            </div>
          </div>
        </Popup>
      </Marker>
      
      <MapUpdater center={coordinates} zoom={mapZoom} />
    </MapContainer>
  );
};

export default PropertyMap;
