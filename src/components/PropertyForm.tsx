import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Upload, X, Image, MapPin, Flower, Sunset, Car, Building, Waves, Mountain, Bath, Hotel, Archive, Home, Building2 } from 'lucide-react';
import { Separator } from "@/components/ui/separator";
import { toast } from "@/hooks/use-toast";
import LocationSelector from './LocationSelector';

const MAX_IMAGES = 5; // Main image + 4 additional images

interface PropertyFormProps {
  onSubmit: (data: any) => void;
}

const PropertyForm: React.FC<PropertyFormProps> = ({ onSubmit }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    location: '',
    type: 'sale',
    bedrooms: '1',
    bathrooms: '1',
    area: '',
    imageUrl: '',
    additionalImages: [] as string[],
    amenities: ['Modern Design', 'Well-maintained', 'Great Location'],
    latitude: null as number | null,
    longitude: null as number | null,
    locationHierarchy: null as any | null,
    // New features
    jardin: false,
    terrasse: false,
    garage: false,
    ascenseur: false,
    vueMer: false,
    vueMontagnes: false,
    piscine: false,
    concierge: false,
    chambreRangement: false,
    meuble: false,
    entreSol: false, // Initialize the new property
  });
  
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [mainImageUploading, setMainImageUploading] = useState(false);
  const [additionalImagesUploading, setAdditionalImagesUploading] = useState(false);
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value, type, checked } = e.target;
    
    // Handle checkboxes separately
    if (type === 'checkbox') {
      setFormData(prev => ({
        ...prev,
        [id]: checked
      }));
    } else {
    setFormData(prev => ({
      ...prev,
        [id]: value
    }));
    
    if (errors[id]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[id];
        return newErrors;
      });
    }
  }
  };
  
  const handleSelectChange = (id: string, value: string) => {
 console.log(id, value)
    setFormData(prev => ({
      ...prev,
      [id]: value
    }));
    
    if (errors[id]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[id];
        return newErrors;
      });
    }
  };
  
  const handleMainImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    if (file.size > 5 * 1024 * 1024) {
      toast({
        title: "File Too Large",
        description: "Image must be less than 5MB",
        variant: "destructive",
      });
      return;
    }
    
    if (!file.type.startsWith('image/')) {
      toast({
        title: "Invalid File Type",
        description: "Only image files are allowed",
        variant: "destructive",
      });
      return;
    }
    
    setMainImageUploading(true);
    
    const reader = new FileReader();
    reader.onload = (event) => {
      setFormData(prev => ({
        ...prev,
        imageUrl: event.target?.result as string
      }));
      setMainImageUploading(false);
    };
    reader.onerror = () => {
      toast({
        title: "Upload Failed",
        description: "Failed to upload image. Please try again.",
        variant: "destructive",
      });
      setMainImageUploading(false);
    };
    reader.readAsDataURL(file);
  };
  
  const handleAdditionalImagesUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    
    if (formData.additionalImages.length + files.length > MAX_IMAGES - 1) {
      toast({
        title: "Too Many Images",
        description: `You can upload a maximum of ${MAX_IMAGES - 1} additional images`,
        variant: "destructive",
      });
      return;
    }
    
    setAdditionalImagesUploading(true);
    
    Array.from(files).forEach(file => {
      if (file.size > 5 * 1024 * 1024) {
        toast({
          title: "File Too Large",
          description: `${file.name} is too large. Images must be less than 5MB`,
          variant: "destructive",
        });
        return;
      }
      
      if (!file.type.startsWith('image/')) {
        toast({
          title: "Invalid File Type",
          description: `${file.name} is not an image file`,
          variant: "destructive",
        });
        return;
      }
      
      const reader = new FileReader();
      reader.onload = (event) => {
        setFormData(prev => ({
          ...prev,
          additionalImages: [...prev.additionalImages, event.target?.result as string]
        }));
      };
      reader.readAsDataURL(file);
    });
    
    setAdditionalImagesUploading(false);
  };
  
  const removeAdditionalImage = (index: number) => {
    setFormData(prev => ({
      ...prev,
      additionalImages: prev.additionalImages.filter((_, i) => i !== index)
    }));
  };
  
  const handleLocationChange = (locationData: {
    address: string;
    coordinates: { lat: number; lng: number };
    locationHierarchy?: any;
  }) => {
    setFormData(prev => ({
      ...prev,
      location: locationData.address,
      latitude: locationData.coordinates.lat,
      longitude: locationData.coordinates.lng,
      locationHierarchy: locationData.locationHierarchy || null
    }));
    
    if (errors.location) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors.location;
        return newErrors;
      });
    }
  };
  
  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    }
    
    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    }
    
    if (!formData.price.trim()) {
      newErrors.price = 'Price is required';
    } else if (isNaN(Number(formData.price)) || Number(formData.price) <= 0) {
      newErrors.price = 'Price must be a positive number';
    }
    
    if (!formData.location.trim()) {
      newErrors.location = 'Location is required';
    }
    
    if (!formData.area.trim()) {
      newErrors.area = 'Area is required';
    } else if (isNaN(Number(formData.area)) || Number(formData.area) <= 0) {
      newErrors.area = 'Area must be a positive number';
    }
    
    if (!formData.imageUrl) {
      newErrors.imageUrl = 'Main image is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      const propertyData = {
        ...formData,
        price: Number(formData.price),
        bedrooms: Number(formData.bedrooms),
        bathrooms: Number(formData.bathrooms),
        area: Number(formData.area),
        latitude: formData.latitude !== null ? formData.latitude : 40.7128,
        longitude: formData.longitude !== null ? formData.longitude : -74.0060
      };
      
      onSubmit(propertyData);
    } else {
      toast({
        title: "Validation Error",
        description: "Please fix the errors in the form",
        variant: "destructive",
      });
    }
  };
  
  return (
    <form onSubmit={handleSubmit} className="p-6 space-y-6">
      <div>
        <h2 className="text-xl font-bold mb-4">Basic Information</h2>
        
        <div className="space-y-4">
          <div>
            <Label htmlFor="title">Property Title</Label>
            <Input 
              id="title" 
              value={formData.title} 
              onChange={handleChange} 
              placeholder="e.g. Modern 3-Bedroom Apartment with Garden"
              className={errors.title ? 'border-red-500' : ''}
            />
            {errors.title && <p className="text-red-500 text-sm mt-1">{errors.title}</p>}
          </div>
          
          <div>
            <Label htmlFor="description">Description</Label>
            <Textarea 
              id="description" 
              value={formData.description} 
              onChange={handleChange} 
              placeholder="Describe your property..."
              className={`min-h-[120px] ${errors.description ? 'border-red-500' : ''}`}
            />
            {errors.description && <p className="text-red-500 text-sm mt-1">{errors.description}</p>}
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="price">Price</Label>
              <Input 
                id="price" 
                value={formData.price} 
                onChange={handleChange} 
                placeholder="Property price"
                className={errors.price ? 'border-red-500' : ''}
              />
              {errors.price && <p className="text-red-500 text-sm mt-1">{errors.price}</p>}
            </div>
            
            <div>
              <Label htmlFor="type">Property Type</Label>
              <Select 
                value={formData.type} 
                onValueChange={(value) => handleSelectChange('type', value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="sale">For Sale</SelectItem>
                  <SelectItem value="rent">For Rent</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </div>
      
      <Separator />
      
      <div>
        <h2 className="text-xl font-bold mb-4">Property Details</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <Label htmlFor="bedrooms">Bedrooms</Label>
            <Select 
              value={formData.bedrooms} 
              onValueChange={(value) => handleSelectChange('bedrooms', value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Bedrooms" />
              </SelectTrigger>
              <SelectContent>
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
                  <SelectItem key={num} value={num.toString()}>{num}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          <div>
            <Label htmlFor="bathrooms">Bathrooms</Label>
            <Select 
              value={formData.bathrooms} 
              onValueChange={(value) => handleSelectChange('bathrooms', value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Bathrooms" />
              </SelectTrigger>
              <SelectContent>
                {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
                  <SelectItem key={num} value={num.toString()}>{num}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          <div>
            <Label htmlFor="area">Area (m²)</Label>
            <Input 
              id="area" 
              value={formData.area} 
              onChange={handleChange} 
              placeholder="Area in square meters"
              className={errors.area ? 'border-red-500' : ''}
            />
            {errors.area && <p className="text-red-500 text-sm mt-1">{errors.area}</p>}
          </div>
        </div>
      </div>
      
      <Separator />
      
      <div>
        <h2 className="text-xl font-bold mb-4">Location</h2>
        
        <div>
          <LocationSelector 
            initialAddress={formData.location} 
            initialCoordinates={
              formData.latitude !== null && formData.longitude !== null 
                ? { lat: formData.latitude, lng: formData.longitude } 
                : undefined
            }
            onLocationChange={handleLocationChange}
          />
          {errors.location && <p className="text-red-500 text-sm mt-1">{errors.location}</p>}
        </div>
      </div>
      
      <Separator />
      
      <div>
        <h2 className="text-xl font-bold mb-4">Images</h2>
        
        <div className="space-y-6">
          <div>
            <Label htmlFor="mainImage">Main Property Image</Label>
            <div className="mt-2">
              {formData.imageUrl ? (
                <div className="relative bg-gray-100 rounded-lg p-2">
                  <img 
                    src={formData.imageUrl} 
                    alt="Property Preview" 
                    className="w-full h-48 md:h-64 object-cover rounded-lg"
                  />
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="absolute top-4 right-4 bg-white"
                    onClick={() => setFormData(prev => ({ ...prev, imageUrl: '' }))}
                  >
                    <X size={16} />
                  </Button>
                </div>
              ) : (
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                  <Input
                    id="mainImage"
                    type="file"
                    accept="image/*"
                    onChange={handleMainImageUpload}
                    className="hidden"
                  />
                  <Label htmlFor="mainImage" className="cursor-pointer flex flex-col items-center space-y-2">
                    <div className="p-3 bg-gray-100 rounded-full">
                      <Upload className="h-6 w-6 text-gray-500" />
                    </div>
                    <span className="text-gray-500">
                      {mainImageUploading ? 'Uploading...' : 'Upload main property image'}
                    </span>
                    <span className="text-sm text-gray-400">Click to browse</span>
                  </Label>
                </div>
              )}
              {errors.imageUrl && <p className="text-red-500 text-sm mt-1">{errors.imageUrl}</p>}
            </div>
          </div>
          
          <div>
            <div className="flex justify-between items-center mb-2">
              <Label>Additional Images (up to {MAX_IMAGES - 1})</Label>
              <span className="text-sm text-gray-500">
                {formData.additionalImages.length}/{MAX_IMAGES - 1}
              </span>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-3">
              {formData.additionalImages.map((img, index) => (
                <div key={index} className="relative bg-gray-100 rounded-lg p-1">
                  <img 
                    src={img} 
                    alt={`Additional ${index + 1}`} 
                    className="w-full h-24 object-cover rounded-lg"
                  />
                  <Button
                    type="button"
                    variant="destructive"
                    size="sm"
                    className="absolute -top-2 -right-2 rounded-full w-6 h-6 p-0"
                    onClick={() => removeAdditionalImage(index)}
                  >
                    <X size={12} />
                  </Button>
                </div>
              ))}
              
              {formData.additionalImages.length < MAX_IMAGES - 1 && (
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-2 text-center h-24 flex items-center justify-center">
                  <Input
                    id="additionalImages"
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleAdditionalImagesUpload}
                    className="hidden"
                  />
                  <Label 
                    htmlFor="additionalImages" 
                    className="cursor-pointer flex flex-col items-center space-y-1"
                  >
                    <Image className="h-5 w-5 text-gray-500" />
                    <span className="text-xs text-gray-500">Add More</span>
                  </Label>
                </div>
              )}
            </div>
            
            <p className="text-sm text-gray-500">
              Upload at least 1 additional image. Images should be less than 5MB each.
            </p>
          </div>
        </div>
      </div>
      
      <div className="pt-4">
        <Button type="submit" className="w-full bg-mellek-primary hover:bg-mellek-secondary">
          List Property
        </Button>
      </div>


      <Separator />

      <div>
        <h2 className="text-xl font-bold mb-4">Caractéristiques générales</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {/* Jardin */}
          <div>
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="jardin"
                checked={formData.jardin}
                onChange={handleChange}
                className="form-checkbox h-5 w-5 text-blue-600"
              />
              <Label htmlFor="jardin" className="flex items-center space-x-2">
                {formData.jardin && <Flower size={16} />}
                <span>Jardin</span>
              </Label>
            </div>
          </div>

          {/* Terrasse */}
          <div>
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="terrasse"
                checked={formData.terrasse}
                onChange={handleChange}
                className="form-checkbox h-5 w-5 text-blue-600"
              />
              <Label htmlFor="terrasse" className="flex items-center space-x-2">
                {formData.terrasse && <Sunset size={16} />}
                <span>Terrasse</span>
              </Label>
            </div>
          </div>

          {/* Garage */}
          <div>
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="garage"
                checked={formData.garage}
                onChange={handleChange}
                className="form-checkbox h-5 w-5 text-blue-600"
              />
              <Label htmlFor="garage" className="flex items-center space-x-2">
                {formData.garage && <Car size={16} />}
                <span>Garage</span>
              </Label>
            </div>
          </div>

          {/* Ascenseur */}
          <div>
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="ascenseur"
                checked={formData.ascenseur}
                onChange={handleChange}
                className="form-checkbox h-5 w-5 text-blue-600"
              />
              <Label htmlFor="ascenseur" className="flex items-center space-x-2">
                {formData.ascenseur && <Building size={16} />}
                <span>Ascenseur</span>
              </Label>
            </div>
          </div>

          {/* Vue sur mer */}
          <div>
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="vueMer"
                checked={formData.vueMer}
                onChange={handleChange}
                className="form-checkbox h-5 w-5 text-blue-600"
              />
              <Label htmlFor="vueMer" className="flex items-center space-x-2">
                {formData.vueMer && <Waves size={16} />}
                <span>Vue sur mer</span>
              </Label>
            </div>
          </div>

          {/* Vue sur les montagnes */}
          <div>
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="vueMontagnes"
                checked={formData.vueMontagnes}
                onChange={handleChange}
                className="form-checkbox h-5 w-5 text-blue-600"
              />
              <Label htmlFor="vueMontagnes" className="flex items-center space-x-2">
                {formData.vueMontagnes && <Mountain size={16} />}
                <span>Vue sur les montagnes</span>
              </Label>
            </div>
          </div>

          {/* Piscine */}
          <div>
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="piscine"
                checked={formData.piscine}
                onChange={handleChange}
                className="form-checkbox h-5 w-5 text-blue-600"
              />
              <Label htmlFor="piscine" className="flex items-center space-x-2">
                {formData.piscine && <Bath size={16} />}
                <span>Piscine</span>
              </Label>
            </div>
          </div>

          {/* Concierge */}
          <div>
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="concierge"
                checked={formData.concierge}
                onChange={handleChange}
                className="form-checkbox h-5 w-5 text-blue-600"
              />
              <Label htmlFor="concierge" className="flex items-center space-x-2">
                {formData.concierge && <Hotel size={16} />}
                <span>Concierge</span>
              </Label>
            </div>
          </div>

          {/* Chambre rangement */}
          <div>
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="chambreRangement"
                checked={formData.chambreRangement}
                onChange={handleChange}
                className="form-checkbox h-5 w-5 text-blue-600"
              />
              <Label htmlFor="chambreRangement" className="flex items-center space-x-2">
                {formData.chambreRangement && <Archive size={16} />}
                <span>Chambre rangement</span>
              </Label>
            </div>
          </div>

          {/* Meublé */}
          <div>
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="meuble"
                checked={formData.meuble}
                onChange={handleChange}
                className="form-checkbox h-5 w-5 text-blue-600"
              />
              <Label htmlFor="meuble" className="flex items-center space-x-2">
                {formData.meuble && <Home size={16} />}
                <span>Meublé</span>
              </Label>
            </div>
          </div>


          {/* Entre-sol */}
          <div>
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="entreSol"
                checked={formData.entreSol}
                onChange={handleChange}
                className="form-checkbox h-5 w-5 text-blue-600"
              />
              <Label htmlFor="entreSol" className="flex items-center space-x-2">
                {formData.entreSol && <Building2 size={16} />}
                <span>Entre-sol</span>
              </Label>
            </div>
          </div>
        </div>
      </div>

      <div className="pt-4">
        <Button type="submit" className="w-full bg-mellek-primary hover:bg-mellek-secondary">
          List Property
        </Button>
      </div>
    </form>
  );
};

export default PropertyForm;
