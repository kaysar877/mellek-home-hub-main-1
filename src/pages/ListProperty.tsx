import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from "@/components/ui/button";
import PropertyForm from '@/components/PropertyForm';
import { nanoid } from 'nanoid';
import { toast } from "@/hooks/use-toast";

const ListProperty = () => {
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userEmail, setUserEmail] = useState('');
  const [userName, setUserName] = useState('');
  const [userPhone, setUserPhone] = useState('');
  
  useEffect(() => {
    const loggedIn = localStorage.getItem('userLoggedIn') === 'true';
    const email = localStorage.getItem('userEmail') || '';
    const name = localStorage.getItem('userName') || '';
    const phone = localStorage.getItem('userPhone') || '';
    
    setIsLoggedIn(loggedIn);
    setUserEmail(email);
    setUserName(name);
    setUserPhone(phone);
    
    if (!loggedIn) {
      toast({
        title: "Login Required",
        description: "You need to be logged in to list a property.",
        variant: "destructive",
      });
      
      setTimeout(() => {
        navigate('/login');
      }, 2000);
    }
  }, [navigate]);
  
  const handleSubmitProperty = (propertyData: any) => {
    try {
      const propertyId = nanoid();
      
      console.log('Property data before optimization:', propertyData);
      
      const optimizedData = optimizePropertyData(propertyData, propertyId);
      
      const enrichedProperty = {
        ...optimizedData,
        id: propertyId,
        ownerEmail: userEmail,
        ownerName: userName,
        ownerPhone: userPhone,
        dateAdded: new Date().toISOString(),
      };
      
      console.log('Enriched property data:', enrichedProperty);
      
      savePropertyToStorage(enrichedProperty, propertyId);
      
      toast({
        title: "Property Listed",
        description: "Your property has been listed successfully.",
      });
      
      navigate(`/property/${propertyId}`);
    } catch (error: any) {
      console.error('Error submitting property:', error);
      
      toast({
        title: "Submission Failed",
        description: error.message || "There was an error listing your property. Please try again or remove some existing properties.",
        variant: "destructive",
      });
    }
  };
  
  const optimizePropertyData = (propertyData: any, propertyId: string) => {
    console.log('Property data in optimize function:', propertyData);
    
    const optimizedData = { ...propertyData };
    
    if (propertyData.latitude) {
      optimizedData.latitude = Number(propertyData.latitude);
    }
    
    if (propertyData.longitude) {
      optimizedData.longitude = Number(propertyData.longitude);
    }
    
    if (optimizedData.imageUrl && optimizedData.imageUrl.length > 500000) {
      try {
        localStorage.setItem(`property_image_${propertyId}`, optimizedData.imageUrl);
        optimizedData.imageUrl = `property_image_${propertyId}`;
        optimizedData.imageIsReference = true;
      } catch (e) {
        console.warn('Could not store main image separately, keeping inline');
      }
    }
    
    if (optimizedData.additionalImages && optimizedData.additionalImages.length > 0) {
      const references: string[] = [];
      
      optimizedData.additionalImages.forEach((img: string, index: number) => {
        if (img.length > 200000) {
          try {
            const imageKey = `property_image_${propertyId}_${index}`;
            localStorage.setItem(imageKey, img);
            references.push(imageKey);
          } catch (e) {
            console.warn(`Could not store additional image ${index}`);
          }
        } else {
          references.push(img);
        }
      });
      
      optimizedData.additionalImages = references;
      optimizedData.additionalImagesAreReferences = true;
    }
    
    return optimizedData;
  };
  
  const savePropertyToStorage = (propertyData: any, propertyId: string) => {
    const propertyKey = `property_${propertyId}`;
    
    try {
      const propertyIds = JSON.parse(localStorage.getItem('propertyIds') || '[]');
      propertyIds.push(propertyId);
      
      localStorage.setItem(propertyKey, JSON.stringify(propertyData));
      localStorage.setItem('propertyIds', JSON.stringify(propertyIds));
      
      try {
        const existingUserProperties = JSON.parse(localStorage.getItem('userProperties') || '[]');
        existingUserProperties.push(propertyData);
        localStorage.setItem('userProperties', JSON.stringify(existingUserProperties));
      } catch (e) {
        console.warn('Could not update userProperties array, but individual property was saved');
      }
    } catch (storageError: any) {
      console.error('Storage error:', storageError);
      
      if (storageError.name === 'QuotaExceededError' || 
          storageError.toString().includes('quota') || 
          storageError.toString().includes('Storage')) {
        
        removePropertyImageReferences(propertyId);
        
        try {
          localStorage.setItem(propertyKey, JSON.stringify({
            ...propertyData,
            imageUrl: 'Storage limit reached - image not saved',
            additionalImages: []
          }));
          
          const propertyIds = JSON.parse(localStorage.getItem('propertyIds') || '[]');
          if (!propertyIds.includes(propertyId)) {
            propertyIds.push(propertyId);
            localStorage.setItem('propertyIds', JSON.stringify(propertyIds));
          }
          
          toast({
            title: "Storage Limit Reached",
            description: "Your property was saved but without images due to browser storage limitations.",
            variant: "destructive",
          });
          
          return;
        } catch (e) {
          clearOldProperties();
          
          try {
            localStorage.setItem(propertyKey, JSON.stringify({
              id: propertyId,
              title: propertyData.title,
              price: propertyData.price,
              location: propertyData.location,
              type: propertyData.type,
              latitude: propertyData.latitude,
              longitude: propertyData.longitude,
              dateAdded: propertyData.dateAdded,
              ownerEmail: propertyData.ownerEmail,
              truncated: true
            }));
            
            const propertyIds = JSON.parse(localStorage.getItem('propertyIds') || '[]');
            if (!propertyIds.includes(propertyId)) {
              propertyIds.push(propertyId);
              localStorage.setItem('propertyIds', JSON.stringify(propertyIds));
            }
            
            toast({
              title: "Storage Limit Reached",
              description: "Your property was saved with minimal information due to storage limitations.",
              variant: "destructive",
            });
            
            return;
          } catch (finalError) {
            throw new Error('Could not save property due to storage limitations. Please remove some existing properties first.');
          }
        }
      } else {
        throw storageError;
      }
    }
  };
  
  const removePropertyImageReferences = (propertyId: string) => {
    try {
      localStorage.removeItem(`property_image_${propertyId}`);
      
      for (let i = 0; i < 10; i++) {
        localStorage.removeItem(`property_image_${propertyId}_${i}`);
      }
    } catch (e) {
      console.error('Error removing image references:', e);
    }
  };
  
  const clearOldProperties = () => {
    try {
      const propertyIds = JSON.parse(localStorage.getItem('propertyIds') || '[]');
      
      if (propertyIds.length > 5) {
        const idsToRemove = propertyIds.slice(0, propertyIds.length - 5);
        
        idsToRemove.forEach((id: string) => {
          localStorage.removeItem(`property_${id}`);
          removePropertyImageReferences(id);
        });
        
        const updatedIds = propertyIds.slice(propertyIds.length - 5);
        localStorage.setItem('propertyIds', JSON.stringify(updatedIds));
        
        try {
          const existingUserProperties = JSON.parse(localStorage.getItem('userProperties') || '[]');
          const updatedProperties = existingUserProperties.filter((p: any) => !idsToRemove.includes(p.id));
          localStorage.setItem('userProperties', JSON.stringify(updatedProperties));
        } catch (e) {
          console.warn('Could not update userProperties array during cleanup');
        }
      }
    } catch (e) {
      console.error('Error clearing old properties:', e);
    }
  };
  
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow flex items-center justify-center bg-gray-50">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Login Required</h1>
            <p className="text-gray-600 mb-6">You need to be logged in to list a property.</p>
            <p className="text-gray-600 mb-6">Redirecting to login page...</p>
            <Button onClick={() => navigate('/login')}>
              Go to Login
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }
  
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow bg-gray-50 py-8">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto mb-8">
            <h1 className="text-3xl font-bold text-mellek-dark mb-2 font-heading">
              List Your Property
            </h1>
            <p className="text-gray-600">
              Fill out the form below to list your property on Mellek Real Estate.
            </p>
          </div>
          
          <div className="max-w-3xl mx-auto bg-white rounded-lg shadow-md overflow-hidden mb-8">
            <PropertyForm onSubmit={handleSubmitProperty} />
          </div>
          
          <div className="max-w-3xl mx-auto mt-4">
            <p className="text-sm text-gray-500">
              <strong>Note:</strong> Browser storage is limited. Try to use smaller images and fewer details if you 
              encounter storage issues. You can also remove some of your existing properties from your account page.
            </p>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default ListProperty;
