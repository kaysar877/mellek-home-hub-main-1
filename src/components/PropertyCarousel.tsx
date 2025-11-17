
import React, { useState, useEffect } from 'react';
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Badge } from "@/components/ui/badge";

interface PropertyCarouselProps {
  images: string[];
  height?: string | number;
  allowFullscreen?: boolean;
}

const PropertyCarousel: React.FC<PropertyCarouselProps> = ({
  images,
  height = 400,
  allowFullscreen = true,
}) => {
  const [fullscreenImage, setFullscreenImage] = useState<string | null>(null);

  const handleImageClick = (imageUrl: string) => {
    if (allowFullscreen) {
      setFullscreenImage(imageUrl);
    }
  };

  const closeFullscreen = () => {
    setFullscreenImage(null);
  };

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeFullscreen();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, []);

  if (!images || images.length === 0) {
    return (
      <div style={{ height }} className="flex items-center justify-center bg-gray-200 rounded-lg">
        <p className="text-gray-500">No images available</p>
      </div>
    );
  }

  return (
    <div className="relative">
      <Carousel className="w-full">
        <CarouselContent>
          {images.map((image, index) => (
            <CarouselItem key={index}>
              <Card className="border-0 rounded-lg overflow-hidden">
                <CardContent className="p-0">
                  <AspectRatio ratio={16 / 9} style={{ height }}>
                    <img
                      src={image}
                      alt={`Property image ${index + 1}`}
                      className="w-full h-full object-cover cursor-pointer"
                      onClick={() => handleImageClick(image)}
                    />
                  </AspectRatio>
                </CardContent>
              </Card>
            </CarouselItem>
          ))}
        </CarouselContent>
        {images.length > 1 && (
          <>
            <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-white/70 hover:bg-white" />
            <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-white/70 hover:bg-white" />
          </>
        )}
      </Carousel>

      {fullscreenImage && (
        <div 
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center animate-fade-in"
          onClick={closeFullscreen}
        >
          <Badge 
            className="absolute top-4 right-4 text-white cursor-pointer bg-transparent hover:bg-white/20"
            onClick={closeFullscreen}
          >
            Close (Esc)
          </Badge>
          <img 
            src={fullscreenImage} 
            alt="Fullscreen property view" 
            className="max-w-[90vw] max-h-[90vh] object-contain"
          />
        </div>
      )}
    </div>
  );
};

export default PropertyCarousel;
