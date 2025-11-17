
import React, { useState, useEffect } from 'react';
import { Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { useNavigate } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface PropertyCardInterestButtonProps {
  propertyId: string;
  compact?: boolean;
}

const PropertyCardInterestButton: React.FC<PropertyCardInterestButtonProps> = ({
  propertyId,
  compact = false
}) => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const [isInterested, setIsInterested] = useState(false);
  const [interestCount, setInterestCount] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  
  const isLoggedIn = localStorage.getItem('userLoggedIn') === 'true';
  
  useEffect(() => {
    if (isLoggedIn) {
      // Check if user has already shown interest in this property
      const interestedProperties = JSON.parse(localStorage.getItem('interestedProperties') || '[]');
      const userInterest = interestedProperties.some((p: any) => p.propertyId === propertyId);
      setIsInterested(userInterest);
    }
    
    // Get total interest count for this property
    const allInterests = JSON.parse(localStorage.getItem('propertyInterests') || '{}');
    const propertyInterests = allInterests[propertyId] || 0;
    setInterestCount(propertyInterests);
  }, [propertyId, isLoggedIn]);
  
  const handleToggleInterest = () => {
    if (!isLoggedIn) {
      toast({
        title: "Authentication Required",
        description: "Please sign in to show interest in properties.",
        variant: "destructive",
      });
      
      navigate('/login', { state: { redirectTo: `/property/${propertyId}` } });
      return;
    }
    
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      // Update interested properties for the user
      const interestedProperties = JSON.parse(localStorage.getItem('interestedProperties') || '[]');
      
      if (isInterested) {
        // Remove interest
        const updatedInterests = interestedProperties.filter((p: any) => p.propertyId !== propertyId);
        localStorage.setItem('interestedProperties', JSON.stringify(updatedInterests));
        
        // Update total interest count
        const allInterests = JSON.parse(localStorage.getItem('propertyInterests') || '{}');
        allInterests[propertyId] = Math.max(0, (allInterests[propertyId] || 0) - 1);
        localStorage.setItem('propertyInterests', JSON.stringify(allInterests));
        
        setInterestCount(allInterests[propertyId] || 0);
        
        toast({
          title: "Interest Removed",
          description: "You are no longer interested in this property.",
        });
      } else {
        // Add interest
        const userEmail = localStorage.getItem('userEmail');
        const userName = localStorage.getItem('userName');
        
        const userInterest = {
          propertyId,
          timestamp: Date.now(),
          userEmail,
          userName
        };
        
        interestedProperties.push(userInterest);
        localStorage.setItem('interestedProperties', JSON.stringify(interestedProperties));
        
        // Update total interest count
        const allInterests = JSON.parse(localStorage.getItem('propertyInterests') || '{}');
        allInterests[propertyId] = (allInterests[propertyId] || 0) + 1;
        localStorage.setItem('propertyInterests', JSON.stringify(allInterests));
        
        setInterestCount(allInterests[propertyId]);
        
        toast({
          title: "Interest Saved",
          description: "This property has been added to your interests.",
        });
      }
      
      setIsInterested(!isInterested);
      setIsLoading(false);
    }, 500);
  };
  
  if (compact) {
    return (
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleToggleInterest}
              disabled={isLoading}
              className={`p-1 h-8 ${isInterested ? 'text-red-500' : 'text-gray-500'}`}
            >
              <Heart className={`h-4 w-4 ${isInterested ? 'fill-red-500' : ''} mr-1`} />
              <span className="text-xs">
                {interestCount > 0 && interestCount}
              </span>
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <p>{isInterested ? 'Remove interest' : 'Save to interests'}</p>
            {interestCount > 0 && <p className="text-xs text-gray-500">{interestCount} people interested</p>}
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    );
  }
  
  return (
    <Button
      variant={isInterested ? "default" : "outline"}
      className={`gap-2 ${isInterested ? 'bg-red-500 hover:bg-red-600' : ''}`}
      onClick={handleToggleInterest}
      disabled={isLoading}
    >
      <Heart className={`h-5 w-5 ${isInterested ? 'fill-white' : ''}`} />
      {isInterested ? 'Saved to Interests' : 'Save to Interests'}
      {interestCount > 0 && (
        <Badge variant="secondary" className="ml-1 bg-white/20 text-white">
          {interestCount}
        </Badge>
      )}
    </Button>
  );
};

export default PropertyCardInterestButton;
