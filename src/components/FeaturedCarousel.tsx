import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import heroImage from "@/assets/jharkhand-hero.jpg";
import hundruFalls from "@/assets/hundru-falls.jpg";
import betlaNationalPark from "@/assets/betla-national-park.jpg";
import netarhatSunset from "@/assets/netarhat-sunset.jpg";
import hotelRaindew from "@/assets/hotel-raindew.jpg";
import hotelCapitol from "@/assets/hotel-capitol-hill.jpg";
import hotelTemple from "@/assets/hotel-temple-view.jpg";

interface CarouselItem {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  type: "hotel" | "attraction";
  location: string;
}

const carouselItems: CarouselItem[] = [
  {
    id: "1",
    title: "Hundru Falls",
    subtitle: "Majestic Waterfall Wonder",
    image: hundruFalls,
    type: "attraction",
    location: "Ranchi"
  },
  {
    id: "2", 
    title: "Hotel Raindew",
    subtitle: "Luxury in the Capital",
    image: hotelRaindew,
    type: "hotel",
    location: "Ranchi"
  },
  {
    id: "3",
    title: "Betla National Park", 
    subtitle: "Wildlife & Adventure",
    image: betlaNationalPark,
    type: "attraction",
    location: "Palamu"
  },
  {
    id: "4",
    title: "Capitol Hill Resort",
    subtitle: "Hill Station Retreat",
    image: hotelCapitol,
    type: "hotel",
    location: "Ranchi"
  },
  {
    id: "5",
    title: "Netarhat Sunset Point",
    subtitle: "Queen of Chotanagpur",
    image: netarhatSunset,
    type: "attraction", 
    location: "Latehar"
  },
  {
    id: "6",
    title: "Temple View Hotel",
    subtitle: "Spiritual Comfort",
    image: hotelTemple,
    type: "hotel",
    location: "Deoghar"
  }
];

export function FeaturedCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % carouselItems.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % carouselItems.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + carouselItems.length) % carouselItems.length);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  return (
    <section className="py-16 bg-gradient-to-br from-background to-accent/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Featured Hotels & <span className="text-primary">Attractions</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover the best accommodations and breathtaking destinations across Jharkhand
          </p>
        </div>

        <div className="relative">
          {/* Main Carousel */}
          <Card 
            className="relative overflow-hidden tourism-card h-96 group"
            onMouseEnter={() => setIsAutoPlaying(false)}
            onMouseLeave={() => setIsAutoPlaying(true)}
          >
            <div className="relative w-full h-full">
              <img 
                src={carouselItems[currentIndex].image}
                alt={carouselItems[currentIndex].title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
              
              {/* Content Overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                <div className="flex items-center gap-2 mb-2">
                  <Badge 
                    variant={carouselItems[currentIndex].type === 'hotel' ? 'default' : 'secondary'}
                    className="text-xs"
                  >
                    {carouselItems[currentIndex].type === 'hotel' ? 'Hotel' : 'Attraction'}
                  </Badge>
                  <div className="flex items-center gap-1 text-white/80">
                    <MapPin className="w-3 h-3" />
                    <span className="text-sm">{carouselItems[currentIndex].location}</span>
                  </div>
                </div>
                <h3 className="text-2xl md:text-3xl font-bold mb-2">
                  {carouselItems[currentIndex].title}
                </h3>
                <p className="text-lg text-white/90">
                  {carouselItems[currentIndex].subtitle}
                </p>
              </div>

              {/* Navigation Arrows */}
              <button 
                onClick={prevSlide}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full p-3 transition-all duration-200 opacity-0 group-hover:opacity-100"
              >
                <ChevronLeft className="w-5 h-5 text-white" />
              </button>
              
              <button 
                onClick={nextSlide}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full p-3 transition-all duration-200 opacity-0 group-hover:opacity-100"
              >
                <ChevronRight className="w-5 h-5 text-white" />
              </button>

              {/* Slide Counter */}
              <div className="absolute top-4 right-4 bg-black/50 text-white px-3 py-1 rounded-full text-sm backdrop-blur-sm">
                {currentIndex + 1} / {carouselItems.length}
              </div>
            </div>
          </Card>

          {/* Dot Indicators */}
          <div className="flex justify-center mt-6 gap-2">
            {carouselItems.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-200 ${
                  index === currentIndex 
                    ? 'bg-primary w-8' 
                    : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'
                }`}
              />
            ))}
          </div>

          {/* Thumbnail Strip */}
          <div className="flex gap-4 mt-8 overflow-x-auto pb-4">
            {carouselItems.map((item, index) => (
              <Card
                key={item.id}
                className={`flex-shrink-0 cursor-pointer transition-all duration-200 ${
                  index === currentIndex 
                    ? 'ring-2 ring-primary scale-105' 
                    : 'hover:ring-2 hover:ring-primary/50'
                }`}
                onClick={() => goToSlide(index)}
              >
                <CardContent className="p-0">
                  <div className="w-24 h-16 overflow-hidden rounded-md">
                    <img 
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}