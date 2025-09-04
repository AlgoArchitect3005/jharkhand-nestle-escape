import { useParams, Link } from "react-router-dom";
import { Navigation } from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { hotels } from "@/data/hotels";
import { Star, MapPin, ExternalLink, ArrowLeft, Wifi, Car, Coffee, Utensils, Phone, Mail } from "lucide-react";
import { MapContainer } from "@/components/MapContainer";
import { ImageGallery } from "@/components/ImageGallery";

const HotelDetails = () => {
  const { id } = useParams<{ id: string }>();
  const hotel = hotels.find(h => h.id === id);

  if (!hotel) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">Hotel Not Found</h1>
          <Link to="/">
            <Button>Back to Home</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <Link to="/" className="inline-flex items-center gap-2 text-primary hover:text-primary-hover mb-8">
          <ArrowLeft className="w-4 h-4" />
          Back to Hotels
        </Link>

        {/* Hotel Header */}
        <div className="mb-12">
          <div className="relative h-96 rounded-2xl overflow-hidden mb-8">
            <img 
              src={hotel.image} 
              alt={hotel.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
            <div className="absolute bottom-8 left-8 text-white">
              <h1 className="text-4xl font-bold mb-2">{hotel.name}</h1>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1">
                  <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  <span className="text-lg">{hotel.rating}</span>
                </div>
                <div className="flex items-center gap-1">
                  <MapPin className="w-5 h-5" />
                  <span>{hotel.location}, {hotel.district}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            <div className="flex-1">
              <p className="text-lg text-muted-foreground mb-6">{hotel.description}</p>
              
              <div className="flex items-center gap-4 mb-6">
                <Badge variant="secondary" className="text-lg px-4 py-2">
                  {hotel.priceRange} per night
                </Badge>
                <Button 
                  size="lg" 
                  className="tourism-button-primary"
                  onClick={() => window.open(hotel.bookingUrl, '_blank')}
                >
                  <ExternalLink className="w-5 h-5 mr-2" />
                  Book Now
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Image Gallery */}
        <div className="mb-12">
          <h2 className="text-2xl font-semibold text-foreground mb-6">Gallery</h2>
          <ImageGallery images={hotel.gallery} hotelName={hotel.name} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
          {/* Room Details */}
          <div>
            <h2 className="text-2xl font-semibold text-foreground mb-6">Room Types</h2>
            
            {/* AC Rooms */}
            <Card className="mb-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  AC Rooms
                  <Badge variant="outline">Premium</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="mb-4">
                  <img 
                    src={hotel.rooms.ac.images[0]} 
                    alt="AC Room"
                    className="w-full h-48 object-cover rounded-lg mb-4"
                  />
                </div>
                <p className="text-muted-foreground mb-4">{hotel.rooms.ac.description}</p>
                <div className="flex flex-wrap gap-2">
                  {hotel.rooms.ac.amenities.map((amenity) => (
                    <Badge key={amenity} variant="secondary" className="text-xs">
                      {amenity}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Non-AC Rooms */}
            <Card className="mb-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  Non-AC Rooms
                  <Badge variant="outline">Budget</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="mb-4">
                  <img 
                    src={hotel.rooms.nonAc.images[0]} 
                    alt="Non-AC Room"
                    className="w-full h-48 object-cover rounded-lg mb-4"
                  />
                </div>
                <p className="text-muted-foreground mb-4">{hotel.rooms.nonAc.description}</p>
                <div className="flex flex-wrap gap-2">
                  {hotel.rooms.nonAc.amenities.map((amenity) => (
                    <Badge key={amenity} variant="secondary" className="text-xs">
                      {amenity}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Dormitory (if available) */}
            {hotel.rooms.dormitory && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    Dormitory
                    <Badge variant="outline">Shared</Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="mb-4">
                    <img 
                      src={hotel.rooms.dormitory.images[0]} 
                      alt="Dormitory"
                      className="w-full h-48 object-cover rounded-lg mb-4"
                    />
                  </div>
                  <p className="text-muted-foreground mb-4">{hotel.rooms.dormitory.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {hotel.rooms.dormitory.amenities.map((amenity) => (
                      <Badge key={amenity} variant="secondary" className="text-xs">
                        {amenity}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Hotel Information & Map */}
          <div>
            <h2 className="text-2xl font-semibold text-foreground mb-6">Location & Contact</h2>
            
            <Card className="mb-6">
              <CardHeader>
                <CardTitle>Address</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-primary mt-1" />
                  <div>
                    <p className="text-foreground font-medium">{hotel.name}</p>
                    <p className="text-muted-foreground">{hotel.address}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Contact Information */}
            <Card className="mb-6">
              <CardHeader>
                <CardTitle>Contact Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-primary" />
                  <span>+91-651-2234567</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-primary" />
                  <span>info@jharkhandhotels.com</span>
                </div>
              </CardContent>
            </Card>

            {/* Interactive Map */}
            <Card>
              <CardHeader>
                <CardTitle>Interactive Map</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <MapContainer 
                  center={hotel.coordinates} 
                  zoom={15}
                  markerPosition={hotel.coordinates}
                  hotelName={hotel.name}
                />
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Book Now Section */}
        <div className="text-center p-8 bg-gradient-to-r from-primary/5 to-accent/5 rounded-2xl">
          <h3 className="text-2xl font-semibold text-foreground mb-4">
            Ready to Book Your Stay?
          </h3>
          <p className="text-muted-foreground mb-6">
            Experience the best of {hotel.district} with comfortable accommodation and excellent service.
          </p>
          <Button 
            size="lg" 
            className="tourism-button-primary text-lg px-8 py-3"
            onClick={() => window.open(hotel.bookingUrl, '_blank')}
          >
            <ExternalLink className="w-5 h-5 mr-2" />
            Book Now - {hotel.priceRange}
          </Button>
        </div>
      </main>
    </div>
  );
};

export default HotelDetails;