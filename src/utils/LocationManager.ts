
import { toast } from "@/hooks/use-toast";

// Cache for storing geocoded locations to reduce API calls
interface LocationCache {
  [key: string]: {
    coordinates: [number, number];
    timestamp: number;
  };
}

// Location hierarchy types
export interface LocationHierarchy {
  country: string;
  city: string;
  district: string;
  neighborhood: string;
}

export interface Coordinates {
  lat: number;
  lng: number;
}

class LocationManager {
  private apiKey: string = 'pk.eyJ1IjoibWVsbGVrLXJlYWwtZXN0YXRlIiwiYSI6ImNscjU4bTVrMzA3Mmwya3FyaWhsNGR4bW0ifQ.y8TiXWu2l81wElI1cGRm5A';
  private cache: LocationCache = {};
  private cacheDuration: number = 7 * 24 * 60 * 60 * 1000; // 7 days in milliseconds
  // Default center of Tunisia
  private defaultCenter: Coordinates = { lat: 36.8065, lng: 10.1815 }; // Tunis, Tunisia
  
  constructor() {
    // Load cache from localStorage if available
    try {
      const savedCache = localStorage.getItem('locationCache');
      if (savedCache) {
        this.cache = JSON.parse(savedCache);
        // Clean expired cache entries
        this.cleanCache();
      }
    } catch (error) {
      console.error('Error loading location cache:', error);
      this.cache = {};
    }
  }
  
  // Save the cache to localStorage
  private saveCache(): void {
    try {
      // Limit cache size to prevent quota issues
      const cacheEntries = Object.keys(this.cache);
      if (cacheEntries.length > 50) {
        // Remove oldest entries if cache gets too large
        const sortedEntries = cacheEntries.sort((a, b) => 
          this.cache[a].timestamp - this.cache[b].timestamp
        );
        
        // Remove the oldest 20% of entries
        const entriesToRemove = Math.ceil(cacheEntries.length * 0.2);
        for (let i = 0; i < entriesToRemove; i++) {
          delete this.cache[sortedEntries[i]];
        }
      }
      
      localStorage.setItem('locationCache', JSON.stringify(this.cache));
    } catch (error) {
      console.error('Error saving location cache:', error);
      // If storage is full, clear the oldest entries
      this.reduceCache();
    }
  }
  
  // Reduce cache size when storage limit is reached
  private reduceCache(): void {
    const cacheEntries = Object.keys(this.cache);
    // Sort by timestamp (oldest first)
    const sortedEntries = cacheEntries.sort((a, b) => 
      this.cache[a].timestamp - this.cache[b].timestamp
    );
    
    // Remove half of the entries, starting with the oldest
    const entriesToRemove = Math.ceil(cacheEntries.length / 2);
    for (let i = 0; i < entriesToRemove; i++) {
      if (sortedEntries[i]) {
        delete this.cache[sortedEntries[i]];
      }
    }
    
    try {
      localStorage.setItem('locationCache', JSON.stringify(this.cache));
    } catch (error) {
      // If still failing, clear entire cache
      this.cache = {};
      localStorage.setItem('locationCache', JSON.stringify(this.cache));
    }
  }
  
  // Clean expired cache entries
  private cleanCache(): void {
    const now = Date.now();
    for (const key in this.cache) {
      if (now - this.cache[key].timestamp > this.cacheDuration) {
        delete this.cache[key];
      }
    }
    this.saveCache();
  }
  
  // Get default center coordinates (Tunisia)
  getDefaultCenter(): Coordinates {
    return this.defaultCenter;
  }
  
  // Check if coordinates are within Tunisia bounds
  isInTunisia(coordinates: Coordinates): boolean {
    // Approximate bounds of Tunisia
    const bounds = {
      north: 37.5, // Northern latitude
      south: 30.2, // Southern latitude
      west: 7.5,   // Western longitude
      east: 11.6   // Eastern longitude
    };
    
    return (
      coordinates.lat <= bounds.north &&
      coordinates.lat >= bounds.south &&
      coordinates.lng >= bounds.west &&
      coordinates.lng <= bounds.east
    );
  }
  
  // Geocode an address to coordinates
  async geocodeAddress(address: string): Promise<Coordinates | null> {
    // Check cache first
    if (this.cache[address] && (Date.now() - this.cache[address].timestamp < this.cacheDuration)) {
      const [lng, lat] = this.cache[address].coordinates;
      return { lat, lng };
    }
    
    try {
      // If not in cache or expired, make API call
      // Focus on Tunisia region by adding country bias
      const response = await fetch(
        `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(address)}.json?access_token=${this.apiKey}&country=tn&limit=1`
      );
      
      if (!response.ok) {
        throw new Error('Geocoding request failed');
      }
      
      const data = await response.json();
      
      if (data.features && data.features.length > 0) {
        const [lng, lat] = data.features[0].center;
        
        // Cache the result
        this.cache[address] = {
          coordinates: [lng, lat],
          timestamp: Date.now()
        };
        this.saveCache();
        
        return { lat, lng };
      } else {
        return null;
      }
    } catch (error) {
      console.error('Geocoding error:', error);
      toast({
        title: "Location Error",
        description: "Could not convert address to coordinates. Please try a different address.",
        variant: "destructive",
      });
      return null;
    }
  }
  
  // Reverse geocode coordinates to address
  async reverseGeocode(coordinates: Coordinates): Promise<LocationHierarchy | null> {
    const { lat, lng } = coordinates;
    const cacheKey = `${lat},${lng}`;
    
    try {
      const response = await fetch(
        `https://api.mapbox.com/geocoding/v5/mapbox.places/${lng},${lat}.json?access_token=${this.apiKey}&types=country,place,district,neighborhood`
      );
      
      if (!response.ok) {
        throw new Error('Reverse geocoding request failed');
      }
      
      const data = await response.json();
      
      if (data.features && data.features.length > 0) {
        // Extract location hierarchy
        const locationHierarchy: LocationHierarchy = {
          country: '',
          city: '',
          district: '',
          neighborhood: ''
        };
        
        // Process features to extract hierarchy
        data.features.forEach((feature: any) => {
          if (feature.place_type.includes('country')) {
            locationHierarchy.country = feature.text;
          } else if (feature.place_type.includes('place')) {
            locationHierarchy.city = feature.text;
          } else if (feature.place_type.includes('district')) {
            locationHierarchy.district = feature.text;
          } else if (feature.place_type.includes('neighborhood')) {
            locationHierarchy.neighborhood = feature.text;
          }
        });
        
        return locationHierarchy;
      } else {
        return null;
      }
    } catch (error) {
      console.error('Reverse geocoding error:', error);
      return null;
    }
  }
  
  // Get suggested locations based on partial input
  async getSuggestions(input: string): Promise<any[]> {
    if (input.length < 3) return [];
    
    try {
      const response = await fetch(
        `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(input)}.json?access_token=${this.apiKey}&country=tn&types=address,place,district,neighborhood`
      );
      
      if (!response.ok) {
        throw new Error('Location suggestions request failed');
      }
      
      const data = await response.json();
      
      if (data.features && data.features.length > 0) {
        return data.features.map((feature: any) => ({
          id: feature.id,
          text: feature.place_name,
          coordinates: {
            lat: feature.center[1],
            lng: feature.center[0]
          },
          placeType: feature.place_type[0]
        }));
      } else {
        return [];
      }
    } catch (error) {
      console.error('Location suggestions error:', error);
      return [];
    }
  }
  
  // Get the Mapbox access token
  getMapboxToken(): string {
    return this.apiKey;
  }
  
  // Fallback method when offline
  getOfflineLocations(): any[] {
    // Return cached locations that could be used offline
    const offlineLocations = [];
    for (const address in this.cache) {
      const [lng, lat] = this.cache[address].coordinates;
      offlineLocations.push({
        address,
        coordinates: { lat, lng }
      });
    }
    return offlineLocations;
  }
}

// Create a singleton instance
const locationManager = new LocationManager();
export default locationManager;
