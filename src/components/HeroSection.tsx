import { Button } from "@/components/ui/button";
import { Search, MapPin } from "lucide-react";
import heroImage from "@/assets/jharkhand-hero.jpg";

interface HeroSectionProps {
  onExploreHotels?: () => void;
  onViewOnMap?: () => void;
}

export function HeroSection({ onExploreHotels, onViewOnMap }: HeroSectionProps) {
  return (
    <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <img 
          src={heroImage} 
          alt="Beautiful Jharkhand landscape" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 tourism-hero opacity-70"></div>
      </div>
      
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <div className="fade-in-up">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Discover
            <span className="text-tourism-gold"> Jharkhand's </span>
            Finest Hotels
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-2xl mx-auto">
            Experience the natural beauty and rich culture of Jharkhand while staying in comfort and luxury
          </p>
        </div>
        
        <div className="fade-in-up-delay">
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              size="lg" 
              className="tourism-button-primary text-lg px-8 py-3"
              onClick={onExploreHotels}
            >
              <Search className="w-5 h-5 mr-2" />
              Explore Hotels
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="text-white border-white/30 hover:bg-white/10 text-lg px-8 py-3"
              onClick={onViewOnMap}
            >
              <MapPin className="w-5 h-5 mr-2" />
              View on Map
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}