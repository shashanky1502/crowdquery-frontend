"use client";

import { useState } from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

interface ImageCarouselProps {
  images: string[];
  className?: string;
}

export function ImageCarousel({ images, className = "" }: ImageCarouselProps) {
  const [loadingStates, setLoadingStates] = useState<boolean[]>(
    Array(images.length).fill(true)
  );

  const handleImageLoad = (index: number) => {
    setLoadingStates((prev) => {
      const newStates = [...prev];
      newStates[index] = false; 
      return newStates;
    });
  };

  const handleImageError = (index: number) => {
    setLoadingStates((prev) => {
      const newStates = [...prev];
      newStates[index] = false; 
      return newStates;
    });
  };

  if (images.length === 0) return null;

  if (images.length === 1) {
    return (
      <div
        className={`rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 ${className}`}
      >
        <div className="relative w-full h-80">
          {loadingStates[0] && (
            <div className="absolute inset-0 bg-gray-200 dark:bg-gray-700 animate-pulse rounded-lg" />
          )}
          <img
            src={images[0] || "/placeholder.svg"}
            alt="Question image"
            className={`w-full h-80 object-contain ${
              loadingStates[0] ? "opacity-0" : "opacity-100"
            } transition-opacity`}
            onLoad={() => handleImageLoad(0)}
            onError={() => handleImageError(0)}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {/* Main Carousel */}
      <Carousel className={`w-full ${className}`}>
        <CarouselContent>
          {images.map((url, index) => (
            <CarouselItem key={index}>
              <div className="relative">
                {loadingStates[index] && (
                  <div className="absolute inset-0 bg-gray-200 dark:bg-gray-700 animate-pulse rounded-lg" />
                )}
                <img
                  src={url || "/placeholder.svg"}
                  alt={`Question image ${index + 1}`}
                  className={`w-full h-80 object-contain rounded-lg border border-gray-200 dark:border-gray-700 ${
                    loadingStates[index] ? "opacity-0" : "opacity-100"
                  } transition-opacity`}
                  onLoad={() => handleImageLoad(index)}
                  onError={() => handleImageError(index)}
                />
                {/* Image counter */}
                {!loadingStates[index] && (
                  <div className="absolute top-4 right-4 bg-black bg-opacity-50 text-white px-3 py-1 rounded-full text-sm">
                    {index + 1} / {images.length}
                  </div>
                )}
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="left-2 bg-black bg-opacity-50 hover:bg-opacity-70 text-white border-none" />
        <CarouselNext className="right-2 bg-black bg-opacity-50 hover:bg-opacity-70 text-white border-none" />
      </Carousel>
    </div>
  );
}
