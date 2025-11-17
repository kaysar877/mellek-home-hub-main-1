
import React, { useEffect, useRef, useState } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import locationManager, { Coordinates } from '@/utils/LocationManager';
import { toast } from '@/hooks/use-toast';

// Default styles for Mapbox
import '@/styles/mapbox.css';

interface MapboxMapProps {
  lat?: number;
  lng?: number;
  address?: string;
  interactive?: boolean;
  markers?: Array<{
    id: string;
    lat: number;
    lng: number;
    title: string;
    price?: number;
    type?: string;
  }>;
  height?: string;
  onLocationSelect?: (location: { 
    address: string; 
    coordinates: Coordinates;
  }) => void;
  onMarkerClick?: (markerId: string) => void;
  focusOnTunisia?: boolean;
}

const MapboxMap: React.FC<MapboxMapProps> = ({
  lat, 
  lng, 
  address,
  interactive = false,
  markers = [],
  height = '400px',
  onLocationSelect,
  onMarkerClick,
  focusOnTunisia = true
}) => {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);
  const [mapLoaded, setMapLoaded] = useState(false);
  const [currentMarkers, setCurrentMarkers] = useState<mapboxgl.Marker[]>([]);
  const [offlineMode, setOfflineMode] = useState(false);
  
  // Initialize map
  useEffect(() => {
    if (!mapContainer.current) return;
    
    // Set Mapbox access token
    mapboxgl.accessToken = locationManager.getMapboxToken();
    
    try {
      // Default coordinates (center of Tunisia)
      const tunisiaCenter = locationManager.getDefaultCenter();
      const defaultLat = lat || tunisiaCenter.lat;
      const defaultLng = lng || tunisiaCenter.lng;
      
      // Create the map
      const mapInstance = new mapboxgl.Map({
        container: mapContainer.current,
        style: 'mapbox://styles/mapbox/streets-v12',
        center: [defaultLng, defaultLat],
        zoom: focusOnTunisia ? 7 : 13, // Wider zoom for Tunisia focus
        maxBounds: focusOnTunisia ? [
          [7.5, 30.2], // Southwest coordinates of Tunisia
          [11.6, 37.5]  // Northeast coordinates of Tunisia
        ] : undefined
      });
      
      map.current = mapInstance;
      
      // Add navigation controls
      mapInstance.addControl(new mapboxgl.NavigationControl(), 'top-right');
      
      // Handle map load
      mapInstance.on('load', () => {
        setMapLoaded(true);
        
        // Add Tunisia boundary if focusing on Tunisia
        if (focusOnTunisia) {
          try {
            mapInstance.addSource('tunisia-boundary', {
              type: 'geojson',
              data: 'https://raw.githubusercontent.com/datasets/geo-countries/master/data/countries.geojson',
            });
            
            mapInstance.addLayer({
              id: 'tunisia-boundary-fill',
              type: 'fill',
              source: 'tunisia-boundary',
              filter: ['==', ['get', 'ISO_A3'], 'TUN'],
              paint: {
                'fill-color': '#f8f9fa',
                'fill-opacity': 0.1
              }
            });
            
            mapInstance.addLayer({
              id: 'tunisia-boundary-line',
              type: 'line',
              source: 'tunisia-boundary',
              filter: ['==', ['get', 'ISO_A3'], 'TUN'],
              paint: {
                'line-color': '#FF385C',
                'line-width': 2
              }
            });
          } catch (error) {
            console.error('Error adding Tunisia boundary:', error);
          }
        }
      });
      
      // If interactive, add click handler for location selection
      if (interactive && onLocationSelect) {
        mapInstance.on('click', async (e) => {
          const { lng, lat } = e.lngLat;
          
          // Check if clicked location is within Tunisia (if focusing on Tunisia)
          if (focusOnTunisia && !locationManager.isInTunisia({ lat, lng })) {
            toast({
              title: "Location Error",
              description: "Please select a location within Tunisia.",
              variant: "destructive",
            });
            return;
          }
          
          // Add or move marker
          if (currentMarkers.length > 0) {
            currentMarkers[0].setLngLat([lng, lat]);
          } else {
            const marker = new mapboxgl.Marker({ color: '#FF385C', draggable: true })
              .setLngLat([lng, lat])
              .addTo(mapInstance);
              
            // Handle drag end
            marker.on('dragend', async () => {
              const lngLat = marker.getLngLat();
              
              // Check if dragged location is within Tunisia (if focusing on Tunisia)
              if (focusOnTunisia && !locationManager.isInTunisia({ lat: lngLat.lat, lng: lngLat.lng })) {
                toast({
                  title: "Location Error",
                  description: "Please select a location within Tunisia.",
                  variant: "destructive",
                });
                // Move marker back to Tunisia
                const tunisiaCenter = locationManager.getDefaultCenter();
                marker.setLngLat([tunisiaCenter.lng, tunisiaCenter.lat]);
                return;
              }
              
              const locationInfo = await locationManager.reverseGeocode({
                lat: lngLat.lat,
                lng: lngLat.lng
              });
              
              const formattedAddress = locationInfo 
                ? `${locationInfo.neighborhood ? locationInfo.neighborhood + ', ' : ''}${locationInfo.district ? locationInfo.district + ', ' : ''}${locationInfo.city ? locationInfo.city + ', ' : ''}${locationInfo.country || ''}`
                : `Unnamed Location (${lngLat.lat.toFixed(6)}, ${lngLat.lng.toFixed(6)})`;
                
              onLocationSelect({
                address: formattedAddress,
                coordinates: { lat: lngLat.lat, lng: lngLat.lng }
              });
            });
            
            setCurrentMarkers([marker]);
          }
          
          // Get address from coordinates
          const locationInfo = await locationManager.reverseGeocode({ lat, lng });
          
          const formattedAddress = locationInfo 
            ? `${locationInfo.neighborhood ? locationInfo.neighborhood + ', ' : ''}${locationInfo.district ? locationInfo.district + ', ' : ''}${locationInfo.city ? locationInfo.city + ', ' : ''}${locationInfo.country || ''}`
            : `Unnamed Location (${lat.toFixed(6)}, ${lng.toFixed(6)})`;
            
          onLocationSelect({
            address: formattedAddress,
            coordinates: { lat, lng }
          });
        });
      }
      
      // Cleanup
      return () => {
        if (map.current) {
          map.current.remove();
          map.current = null;
        }
      };
    } catch (error) {
      console.error('Error initializing map:', error);
      setOfflineMode(true);
      
      toast({
        title: "Map Error",
        description: "Could not load the map. Showing offline mode instead.",
        variant: "destructive",
      });
    }
  }, [lat, lng, interactive, onLocationSelect, focusOnTunisia]);
  
  // Handle address geocoding
  useEffect(() => {
    const geocodeAddress = async () => {
      if (address && !lat && !lng && map.current) {
        const coordinates = await locationManager.geocodeAddress(address);
        
        if (coordinates) {
          map.current.flyTo({
            center: [coordinates.lng, coordinates.lat],
            zoom: 14,
            essential: true
          });
          
          // Add marker for the address
          if (currentMarkers.length > 0) {
            currentMarkers[0].setLngLat([coordinates.lng, coordinates.lat]);
          } else {
            const marker = new mapboxgl.Marker({ color: '#FF385C' })
              .setLngLat([coordinates.lng, coordinates.lat])
              .addTo(map.current);
              
            setCurrentMarkers([marker]);
          }

          if (onLocationSelect) {
            onLocationSelect({ address, coordinates });
          }
        }
      }
    };
    
    if (mapLoaded) {
      geocodeAddress();
    }
  }, [address, lat, lng, mapLoaded, onLocationSelect]);
  
  // Handle markers
  useEffect(() => {
    if (!mapLoaded || !map.current) return;
    
    // Remove existing markers
    currentMarkers.forEach(marker => marker.remove());
    
    // Add new markers
    const newMarkers = markers.map(markerData => {
      const { id, lat, lng, title, price, type } = markerData;
      
      // Create marker element
      const el = document.createElement('div');
      el.className = 'custom-marker';
      el.innerHTML = `
        <div class="marker-pin" style="background-color: ${type === 'rent' ? '#4F46E5' : '#FF385C'}">
          ${price ? `<span>$${Number(price).toLocaleString()}</span>` : ''}
        </div>
      `;
      
      // Create popup
      const popup = new mapboxgl.Popup({ offset: 25 }).setHTML(`
        <div class="marker-popup">
          <h3>${title}</h3>
          <p>${type === 'rent' ? 'For Rent' : 'For Sale'}</p>
          <p>$${Number(price).toLocaleString()}</p>
        </div>
      `);
      
      // Create and add marker
      const marker = new mapboxgl.Marker(el)
        .setLngLat([lng, lat])
        .setPopup(popup)
        .addTo(map.current!);
        
      // Add click event
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        if (onMarkerClick) {
          onMarkerClick(id);
        }
        popup.addTo(map.current!)
      });
      
      return marker;
    });
    
    setCurrentMarkers(newMarkers);
    
    // If markers exist, fit map to show all markers
    if (markers.length > 1 && map.current) {
      const bounds = new mapboxgl.LngLatBounds();
      markers.forEach(marker => {
        bounds.extend([marker.lng, marker.lat]);
      });
      
      map.current.fitBounds(bounds, {
        padding: 50,
        maxZoom: 15
      });
    }
    
    return () => {
      newMarkers.forEach(marker => marker.remove());
    };
  }, [markers, mapLoaded, onMarkerClick]);
  
  // Render offline fallback
  if (offlineMode) {
    return (
      <div className="border rounded-lg bg-gray-100" style={{ height }}>
        <div className="p-4">
          <h3 className="text-lg font-semibold mb-2">Map Unavailable</h3>
          <p className="text-gray-600 mb-4">The map couldn't be loaded. Here's the location information:</p>
          
          {address && (
            <div className="bg-white p-3 rounded shadow-sm mb-3">
              <strong>Address:</strong> {address}
            </div>
          )}
          
          {lat && lng && (
            <div className="bg-white p-3 rounded shadow-sm">
              <strong>Coordinates:</strong> {lat.toFixed(6)}, {lng.toFixed(6)}
            </div>
          )}
          
          {markers.length > 0 && (
            <div className="mt-4">
              <h4 className="font-medium mb-2">Properties in this area:</h4>
              <div className="space-y-2">
                {markers.map(marker => (
                  <div key={marker.id} className="bg-white p-3 rounded shadow-sm">
                    <p className="font-medium">{marker.title}</p>
                    {marker.price && <p>${Number(marker.price).toLocaleString()}</p>}
                    {marker.type && <p>{marker.type === 'rent' ? 'For Rent' : 'For Sale'}</p>}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }
  
  return (
    <div className="relative rounded-lg overflow-hidden shadow-md">
      <div ref={mapContainer} style={{ height }} className="w-full" />
      {!mapLoaded && (
        <div className="absolute inset-0 bg-gray-100 flex items-center justify-center">
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-t-mellek-primary border-gray-200 rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-gray-600">Loading map...</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default MapboxMap;
