import { Navigation } from "@/components/Navigation";
import { HeroSection } from "@/components/HeroSection";
import { FeaturedCarousel } from "@/components/FeaturedCarousel";
import { HotelCard } from "@/components/HotelCard";
import { hotels } from "@/data/hotels";
import { Badge } from "@/components/ui/badge";
import { useRef } from "react";

const Index = () => {
  const hotelsRef = useRef<HTMLElement>(null);
  
  const scrollToHotels = () => {
    hotelsRef.current?.scrollIntoView({ 
      behavior: 'smooth',
      block: 'start'
    });
  };

  const openMapView = () => {
    // Open interactive map view - could be expanded to a modal or separate page
    window.open('https://www.google.com/maps/search/hotels+in+jharkhand+india', '_blank');
  };
  // Group hotels by district
  const hotelsByDistrict = hotels.reduce((acc, hotel) => {
    if (!acc[hotel.district]) {
      acc[hotel.district] = [];
    }
    acc[hotel.district].push(hotel);
    return acc;
  }, {} as Record<string, typeof hotels>);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <HeroSection 
        onExploreHotels={scrollToHotels}
        onViewOnMap={openMapView}
      />
      
      <FeaturedCarousel />
      
      <main ref={hotelsRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Discover Hotels Across Jharkhand
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            From bustling cities to serene hill stations, find the perfect accommodation 
            in every corner of Jharkhand's beautiful landscape.
          </p>
        </div>

        {Object.entries(hotelsByDistrict).map(([district, districtHotels]) => (
          <div key={district} className="mb-16">
            <div className="flex items-center gap-3 mb-8">
              <h3 className="text-2xl font-semibold text-foreground">{district} District</h3>
              <Badge variant="secondary" className="text-sm">
                {districtHotels.length} Hotels
              </Badge>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {districtHotels.map((hotel) => (
                <div key={hotel.id} className="fade-in-up">
                  <HotelCard {...hotel} />
                </div>
              ))}
            </div>
          </div>
        ))}

        <div className="text-center mt-16 p-8 bg-gradient-to-r from-primary/5 to-accent/5 rounded-2xl">
          <h3 className="text-2xl font-semibold text-foreground mb-4">
            Can't Find What You're Looking For?
          </h3>
          <p className="text-muted-foreground mb-6">
            Contact our travel experts for personalized recommendations and bookings.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="tel:+91-651-2234567" 
              className="tourism-button-primary inline-flex items-center"
            >
              Call Us: +91-651-2234567
            </a>
            <a 
              href="mailto:info@jharkhandhotels.com" 
              className="tourism-button-primary inline-flex items-center"
            >
              Email: info@jharkhandhotels.com
            </a>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;
