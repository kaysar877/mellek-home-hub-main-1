
import React, { useState, useEffect, useRef } from 'react';
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Loader2, MapPin, CheckCircle, XCircle, Flag, Navigation, Map as MapIcon } from 'lucide-react';
import locationManager, { Coordinates, LocationHierarchy } from '@/utils/LocationManager';
import MapboxMap from './MapboxMap';
import OpenStreetMap from './OpenStreetMap';
import { toast } from '@/hooks/use-toast';
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";

interface LocationSelectorProps {
  initialAddress?: string;
  initialCoordinates?: Coordinates;
  onLocationChange: (location: {
    address: string;
    coordinates: Coordinates;
    locationHierarchy?: LocationHierarchy;
  }) => void;
}

const LocationSelector: React.FC<LocationSelectorProps> = ({
  initialAddress = '',
  initialCoordinates,
  onLocationChange
}) => {
  const [address, setAddress] = useState(initialAddress);
  const [coordinates, setCoordinates] = useState<Coordinates | null>(initialCoordinates || null);
  const [suggestions, setSuggestions] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [verified, setVerified] = useState(false);
  const [locationHierarchy, setLocationHierarchy] = useState<LocationHierarchy | null>(null);
  const [recentLocations, setRecentLocations] = useState<{ address: string; coordinates: Coordinates }[]>([]);
  const [direction, setDirection] = useState<'ltr' | 'rtl'>('ltr');
  const [gettingLocation, setGettingLocation] = useState(false);
  const [mapType, setMapType] = useState<'mapbox' | 'osm'>('mapbox');
  const suggestionsRef = useRef<HTMLDivElement>(null);
  
  const detectRTL = (text: string) => {
    const rtlChars = /[\u0591-\u07FF\u200F\u202B\u202E\uFB1D-\uFDFD\uFE70-\uFEFC]/;
    return rtlChars.test(text);
  };
  
  useEffect(() => {
    try {
      const savedLocations = localStorage.getItem('recentLocations');
      if (savedLocations) {
        setRecentLocations(JSON.parse(savedLocations));
      }
    } catch (error) {
      console.error('Error loading recent locations:', error);
    }
    
    if (initialAddress && detectRTL(initialAddress)) {
      setDirection('rtl');
    }
  }, [initialAddress]);
  
  const saveRecentLocation = (location: { address: string; coordinates: Coordinates }) => {
    try {
      const exists = recentLocations.some(loc => 
        loc.coordinates.lat === location.coordinates.lat && 
        loc.coordinates.lng === location.coordinates.lng
      );
      
      if (!exists) {
        const newRecentLocations = [
          location,
          ...recentLocations.filter(loc => loc.address !== location.address).slice(0, 4)
        ];
        setRecentLocations(newRecentLocations);
        localStorage.setItem('recentLocations', JSON.stringify(newRecentLocations));
      }
    } catch (error) {
      console.error('Error saving recent location:', error);
    }
  };
  
  const handleAddressChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setAddress(value);
    setVerified(false);
    
    if (detectRTL(value)) {
      setDirection('rtl');
    } else {
      setDirection('ltr');
    }
    
    if (value.length >= 3) {
      setLoading(true);
      setShowSuggestions(true);
      
      try {
        const suggestions = await locationManager.getSuggestions(value);
        setSuggestions(suggestions);
      } catch (error) {
        console.error('Error getting suggestions:', error);
        setSuggestions([]);
      } finally {
        setLoading(false);
      }
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  };
  
  const handleSuggestionSelect = async (suggestion: any) => {
    setAddress(suggestion.text);
    setCoordinates(suggestion.coordinates);
    setSuggestions([]);
    setShowSuggestions(false);
    setVerified(true);
    
    if (!locationManager.isInTunisia(suggestion.coordinates)) {
      toast({
        title: "Location Notice",
        description: "The selected location appears to be outside Tunisia.",
        variant: "default",
      });
    }
    
    const hierarchy = await locationManager.reverseGeocode(suggestion.coordinates);
    setLocationHierarchy(hierarchy);
    
    saveRecentLocation({
      address: suggestion.text,
      coordinates: suggestion.coordinates
    });
    
    onLocationChange({
      address: suggestion.text,
      coordinates: suggestion.coordinates,
      locationHierarchy: hierarchy || undefined
    });
  };
  
  const handleMapLocationSelect = async (location: { address: string; coordinates: Coordinates }) => {
    setAddress(location.address);
    setCoordinates(location.coordinates);
    setVerified(true);
    
    const hierarchy = await locationManager.reverseGeocode(location.coordinates);
    setLocationHierarchy(hierarchy);
    
    saveRecentLocation(location);
    
    onLocationChange({
      ...location,
      locationHierarchy: hierarchy || undefined
    });
  };
  
  const handleRecentLocationSelect = async (location: { address: string; coordinates: Coordinates }) => {
    setAddress(location.address);
    setCoordinates(location.coordinates);
    setVerified(true);
    setShowSuggestions(false);
    
    if (detectRTL(location.address)) {
      setDirection('rtl');
    } else {
      setDirection('ltr');
    }
    
    const hierarchy = await locationManager.reverseGeocode(location.coordinates);
    setLocationHierarchy(hierarchy);

    onLocationChange({
      ...location,
      locationHierarchy: hierarchy || undefined
    });
  };
  
  const handleShareMyLocation = () => {
    if (!navigator.geolocation) {
      toast({
        title: "Geolocation Not Supported",
        description: "Your browser doesn't support geolocation services.",
        variant: "destructive",
      });
      return;
    }
    
    setGettingLocation(true);
    
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const userCoords = {
          lat: position.coords.latitude,
          lng: position.coords.longitude
        };
        
        if (!locationManager.isInTunisia(userCoords)) {
          toast({
            title: "Location Notice",
            description: "Your current location appears to be outside Tunisia.",
            variant: "default",
          });
        }
        
        setCoordinates(userCoords);
        
        try {
          const locationInfo = await locationManager.reverseGeocode(userCoords);
          
          if (locationInfo) {
            const formattedAddress = `${locationInfo.neighborhood ? locationInfo.neighborhood + ', ' : ''}${locationInfo.district ? locationInfo.district + ', ' : ''}${locationInfo.city ? locationInfo.city + ', ' : ''}${locationInfo.country || ''}`;
            setAddress(formattedAddress);
            setLocationHierarchy(locationInfo);
            setVerified(true);
            
            if (detectRTL(formattedAddress)) {
              setDirection('rtl');
            }
            
            onLocationChange({
              address: formattedAddress,
              coordinates: userCoords,
              locationHierarchy: locationInfo
            });
            
            saveRecentLocation({
              address: formattedAddress,
              coordinates: userCoords
            });
            
            toast({
              title: "Location Found",
              description: `Your location: ${formattedAddress}`,
              variant: "default",
            });
          } else {
            const defaultAddress = `Location at ${userCoords.lat.toFixed(6)}, ${userCoords.lng.toFixed(6)}`;
            setAddress(defaultAddress);
            setVerified(true);
            
            onLocationChange({
              address: defaultAddress,
              coordinates: userCoords
            });
            
            saveRecentLocation({
              address: defaultAddress,
              coordinates: userCoords
            });
            
            toast({
              title: "Location Found",
              description: "Using coordinates as address information couldn't be determined.",
              variant: "default",
            });
          }
        } catch (error) {
          console.error('Error in reverse geocoding:', error);
          const defaultAddress = `Location at ${userCoords.lat.toFixed(6)}, ${userCoords.lng.toFixed(6)}`;
          setAddress(defaultAddress);
          setVerified(true);
          
          onLocationChange({
            address: defaultAddress,
            coordinates: userCoords
          });
          
          toast({
            title: "Location Found",
            description: "Using coordinates as address lookup failed.",
            variant: "default",
          });
        } finally {
          setGettingLocation(false);
        }
      },
      (error) => {
        console.error('Geolocation error:', error);
        setGettingLocation(false);
        
        let errorMessage = "Failed to get your location.";
        
        switch (error.code) {
          case error.PERMISSION_DENIED:
            errorMessage = "Location access was denied. Please allow location access and try again.";
            break;
          case error.POSITION_UNAVAILABLE:
            errorMessage = "Location information is unavailable. Please try again later.";
            break;
          case error.TIMEOUT:
            errorMessage = "Location request timed out. Please try again.";
            break;
        }
        
        toast({
          title: "Location Error",
          description: errorMessage,
          variant: "destructive",
        });
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0
      }
    );
  };
  
  const handleCoordinateInput = () => {
    const latInput = prompt('Enter latitude (e.g., 36.8065 for Tunis):');
    const lngInput = prompt('Enter longitude (e.g., 10.1815 for Tunis):');
    
    if (latInput && lngInput) {
      const lat = parseFloat(latInput);
      const lng = parseFloat(lngInput);
      
      if (!isNaN(lat) && !isNaN(lng)) {
        const newCoordinates = { lat, lng };
        
        if (!locationManager.isInTunisia(newCoordinates)) {
          toast({
            title: "Location Notice",
            description: "The entered coordinates appear to be outside Tunisia.",
            variant: "default",
          });
        }
        
        setCoordinates(newCoordinates);
        
        locationManager.reverseGeocode(newCoordinates).then(locationInfo => {
          if (locationInfo) {
            const formattedAddress = `${locationInfo.neighborhood ? locationInfo.neighborhood + ', ' : ''}${locationInfo.district ? locationInfo.district + ', ' : ''}${locationInfo.city ? locationInfo.city + ', ' : ''}${locationInfo.country || ''}`;
            setAddress(formattedAddress);
            setLocationHierarchy(locationInfo);
            setVerified(true);
            
            if (detectRTL(formattedAddress)) {
              setDirection('rtl');
            }
            
            onLocationChange({
              address: formattedAddress,
              coordinates: newCoordinates,
              locationHierarchy: locationInfo
            });
            
            saveRecentLocation({
              address: formattedAddress,
              coordinates: newCoordinates
            });
          } else {
            setAddress(`Location at ${lat.toFixed(6)}, ${lng.toFixed(6)}`);
            setVerified(true);
            
            onLocationChange({
              address: `Location at ${lat.toFixed(6)}, ${lng.toFixed(6)}`,
              coordinates: newCoordinates
            });
          }
        });
      }
    }
  };
  
  const verifyLocation = async () => {
    if (!address) return;
    
    setLoading(true);
    try {
      const coords = await locationManager.geocodeAddress(address);
      
      if (coords) {
        if (!locationManager.isInTunisia(coords)) {
          toast({
            title: "Location Notice",
            description: "The verified address appears to be outside Tunisia.",
            variant: "default",
          });
        }
        
        setCoordinates(coords);
        setVerified(true);
        
        const hierarchy = await locationManager.reverseGeocode(coords);
        setLocationHierarchy(hierarchy);
        
        onLocationChange({
          address,
          coordinates: coords,
          locationHierarchy: hierarchy || undefined
        });
        
        saveRecentLocation({
          address,
          coordinates: coords
        });
      } else {
        setVerified(false);
        toast({
          title: "Verification Failed",
          description: "Could not verify this address. Try being more specific or use the map to select a location.",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error('Error verifying location:', error);
      setVerified(false);
    } finally {
      setLoading(false);
    }
  };
  
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (suggestionsRef.current && !suggestionsRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    }
    
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);
  
  return (
    <div className="space-y-4" dir={direction}>
      <div className="space-y-2">
        <Label htmlFor="location">Property Address</Label>
        <div className="relative">
          <MapPin className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
          <Input
            id="location"
            placeholder={direction === 'rtl' ? "أدخل عنوان العقار" : "Enter property address"}
            value={address}
            onChange={handleAddressChange}
            className={`pl-10 ${verified ? 'border-green-500' : ''}`}
            onFocus={() => setShowSuggestions(true)}
            dir={direction}
          />
          
          {loading && (
            <div className="absolute right-3 top-3">
              <Loader2 className="h-4 w-4 animate-spin text-gray-400" />
            </div>
          )}
          
          {verified && !loading && (
            <div className="absolute right-3 top-3">
              <CheckCircle className="h-4 w-4 text-green-500" />
            </div>
          )}
          
          {address && !verified && !loading && (
            <div className="absolute right-3 top-3">
              <XCircle className="h-4 w-4 text-red-500" />
            </div>
          )}
          
          {showSuggestions && (suggestions.length > 0 || recentLocations.length > 0) && (
            <div 
              ref={suggestionsRef}
              className="absolute z-10 mt-1 w-full bg-white rounded-md shadow-lg max-h-60 overflow-auto"
              dir={direction}
            >
              {recentLocations.length > 0 && (
                <div className="p-2 border-b">
                  <p className="text-xs font-semibold text-gray-500 mb-1">
                    {direction === 'rtl' ? "المواقع الأخيرة" : "Recent Locations"}
                  </p>
                  {recentLocations.map((location, index) => (
                    <div
                      key={`recent-${index}`}
                      className="px-2 py-1.5 hover:bg-gray-100 cursor-pointer text-sm rounded"
                      onClick={() => handleRecentLocationSelect(location)}
                    >
                      <div className="flex items-center">
                        <MapPin className="h-3 w-3 text-gray-400 mr-1.5" />
                        <span className="truncate">{location.address}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
              
              {suggestions.length > 0 && (
                <div className="p-2">
                  <p className="text-xs font-semibold text-gray-500 mb-1">
                    {direction === 'rtl' ? "الاقتراحات" : "Suggestions"}
                  </p>
                  {suggestions.map((suggestion) => (
                    <div
                      key={suggestion.id}
                      className="px-2 py-1.5 hover:bg-gray-100 cursor-pointer text-sm rounded"
                      onClick={() => handleSuggestionSelect(suggestion)}
                    >
                      <div className="flex items-center">
                        <MapPin className="h-3 w-3 text-gray-400 mr-1.5" />
                        <span className="truncate">{suggestion.text}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
      
      <div className="flex flex-wrap gap-2">
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={verifyLocation}
          disabled={!address || loading}
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              {direction === 'rtl' ? "جاري التحقق..." : "Verifying..."}
            </>
          ) : (
            direction === 'rtl' ? "التحقق من العنوان" : "Verify Address"
          )}
        </Button>
        
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={handleShareMyLocation}
          disabled={gettingLocation}
        >
          {gettingLocation ? (
            <>
              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              {direction === 'rtl' ? "جاري تحديد الموقع..." : "Getting location..."}
            </>
          ) : (
            <>
              <Navigation className="h-4 w-4 mr-1.5" />
              {direction === 'rtl' ? "مشاركة موقعي" : "Share My Location"}
            </>
          )}
        </Button>
        
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={handleCoordinateInput}
        >
          {direction === 'rtl' ? "إدخال الإحداثيات" : "Enter Coordinates"}
        </Button>
        
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => setMapType(mapType === 'mapbox' ? 'osm' : 'mapbox')}
        >
          <MapIcon className="h-4 w-4 mr-1.5" />
          {direction === 'rtl' 
            ? mapType === 'mapbox' ? "استخدام خريطة مفتوحة" : "استخدام خريطة Mapbox" 
            : mapType === 'mapbox' ? "Use OpenStreetMap" : "Use Mapbox"
          }
        </Button>
      </div>
      
      {locationHierarchy && (
        <div className="grid grid-cols-2 gap-2 mt-4 bg-gray-50 p-3 rounded-md border" dir={direction}>
          {locationHierarchy.country && (
            <div>
              <Label className="text-xs text-gray-500">
                {direction === 'rtl' ? "البلد" : "Country"}
              </Label>
              <p className="text-sm font-medium">{locationHierarchy.country}</p>
            </div>
          )}
          
          {locationHierarchy.city && (
            <div>
              <Label className="text-xs text-gray-500">
                {direction === 'rtl' ? "المدينة" : "City"}
              </Label>
              <p className="text-sm font-medium">{locationHierarchy.city}</p>
            </div>
          )}
          
          {locationHierarchy.district && (
            <div>
              <Label className="text-xs text-gray-500">
                {direction === 'rtl' ? "المنطقة" : "District"}
              </Label>
              <p className="text-sm font-medium">{locationHierarchy.district}</p>
            </div>
          )}
          
          {locationHierarchy.neighborhood && (
            <div>
              <Label className="text-xs text-gray-500">
                {direction === 'rtl' ? "الحي" : "Neighborhood"}
              </Label>
              <p className="text-sm font-medium">{locationHierarchy.neighborhood}</p>
            </div>
          )}
        </div>
      )}
      
      <div className="mt-6">
        <Label className="mb-2 block">
          {direction === 'rtl' ? "حدد الموقع على الخريطة" : "Pin Location on Map"}
        </Label>
        <div className="border rounded-lg overflow-hidden">
          {mapType === 'mapbox' ? (
            <MapboxMap
              lat={coordinates?.lat}
              lng={coordinates?.lng}
              address={address}
              interactive={true}
              height="300px"
              onLocationSelect={handleMapLocationSelect}
              focusOnTunisia={true}
            />
          ) : (
            <OpenStreetMap
              latitude={coordinates?.lat}
              longitude={coordinates?.lng}
              zoom={14}
              height="300px"
              showMarker={true}
            />
          )}
        </div>
        <p className="text-xs text-gray-500 mt-1">
          {direction === 'rtl' 
            ? "انقر على الخريطة لتحديد الموقع الدقيق أو اسحب العلامة لضبطها."
            : "Click on the map to set the exact location or drag the marker to adjust."}
        </p>
        {mapType === 'osm' && (
          <Alert className="mt-2">
            <AlertTitle>
              {direction === 'rtl' ? "ملاحظة حول خريطة OpenStreetMap" : "OpenStreetMap Notice"}
            </AlertTitle>
            <AlertDescription>
              {direction === 'rtl' 
                ? "خريطة OpenStreetMap هي للعرض فقط. لتحديد موقع دقيق، يرجى استخدام خريطة Mapbox."
                : "OpenStreetMap is for viewing only. For interactive location selection, please use the Mapbox map."}
            </AlertDescription>
          </Alert>
        )}
      </div>
      
      {coordinates && (
        <div className="bg-gray-50 p-3 rounded-md border text-sm">
          <p className="font-medium mb-1">
            {direction === 'rtl' ? "إحداثيات الموقع:" : "Location Coordinates:"}
          </p>
          <div className="flex space-x-4">
            <div>
              <span className="text-gray-500">
                {direction === 'rtl' ? "خط العرض:" : "Latitude:"}
              </span> {coordinates.lat.toFixed(6)}
            </div>
            <div>
              <span className="text-gray-500">
                {direction === 'rtl' ? "خط الطول:" : "Longitude:"}
              </span> {coordinates.lng.toFixed(6)}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LocationSelector;
