import { useState } from "react";
import { Card } from "@/components/ui/card";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface ImageGalleryProps {
  images: string[];
  hotelName: string;
}

export function ImageGallery({ images, hotelName }: ImageGalleryProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextImage = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length);
  };

  return (
    <div className="space-y-6">
      {/* Main Image Carousel */}
      <Card className="relative overflow-hidden">
        <div className="relative h-96">
          <img 
            src={images[currentIndex]} 
            alt={`${hotelName} - Image ${currentIndex + 1}`}
            className="w-full h-full object-cover"
          />
          
          {/* Navigation Arrows */}
          <button 
            onClick={prevImage}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white/90 rounded-full p-2 transition-all duration-200"
          >
            <ChevronLeft className="w-6 h-6 text-gray-800" />
          </button>
          
          <button 
            onClick={nextImage}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white/90 rounded-full p-2 transition-all duration-200"
          >
            <ChevronRight className="w-6 h-6 text-gray-800" />
          </button>
          
          {/* Image Counter */}
          <div className="absolute bottom-4 right-4 bg-black/50 text-white px-3 py-1 rounded-full text-sm">
            {currentIndex + 1} / {images.length}
          </div>
        </div>
      </Card>

      {/* Thumbnail Grid */}
      <div className="grid grid-cols-3 gap-4">
        {images.map((image, index) => (
          <Card 
            key={index}
            className={`cursor-pointer overflow-hidden transition-all duration-200 ${
              index === currentIndex ? 'ring-2 ring-primary' : 'hover:ring-2 hover:ring-primary/50'
            }`}
            onClick={() => setCurrentIndex(index)}
          >
            <img 
              src={image} 
              alt={`${hotelName} - Thumbnail ${index + 1}`}
              className="w-full h-24 object-cover"
            />
          </Card>
        ))}
      </div>
    </div>
  );
}