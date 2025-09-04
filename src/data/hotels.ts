import hotelRanchi from "@/assets/hotel-ranchi.jpg";
import hotelDeoghar from "@/assets/hotel-deoghar.jpg";
import hotelJamshedpur from "@/assets/hotel-jamshedpur.jpg";

export interface Hotel {
  id: string;
  name: string;
  rating: number;
  image: string;
  location: string;
  district: string;
  priceRange: string;
  description: string;
  address: string;
  coordinates: [number, number];
  bookingUrl: string;
  gallery: string[];
  rooms: {
    ac: {
      images: string[];
      description: string;
      amenities: string[];
    };
    nonAc: {
      images: string[];
      description: string;
      amenities: string[];
    };
    dormitory?: {
      images: string[];
      description: string;
      amenities: string[];
    };
  };
}

export const hotels: Hotel[] = [
  // Ranchi District
  {
    id: "ranchi-1",
    name: "Green Valley Resort",
    rating: 4.5,
    image: hotelRanchi,
    location: "Morabadi",
    district: "Ranchi",
    priceRange: "₹3,500 - ₹5,000",
    description: "A luxurious resort nestled in the heart of Ranchi, offering modern amenities with a touch of local culture.",
    address: "Morabadi Hill Station Road, Ranchi, Jharkhand 834008",
    coordinates: [23.3441, 85.3096],
    bookingUrl: "https://www.booking.com/searchresults.html?ss=Green+Valley+Resort+Ranchi",
    gallery: [hotelRanchi, hotelRanchi, hotelRanchi],
    rooms: {
      ac: {
        images: [hotelRanchi],
        description: "Spacious AC rooms with modern amenities, mountain views, and premium bedding.",
        amenities: ["Air Conditioning", "Free WiFi", "Room Service", "TV", "Mini Bar"]
      },
      nonAc: {
        images: [hotelRanchi],
        description: "Comfortable non-AC rooms with natural ventilation and garden views.",
        amenities: ["Fan", "Free WiFi", "Room Service", "TV"]
      }
    }
  },
  {
    id: "ranchi-2",
    name: "Capital City Hotel",
    rating: 4.2,
    image: hotelRanchi,
    location: "Main Road",
    district: "Ranchi",
    priceRange: "₹2,500 - ₹4,000",
    description: "Contemporary hotel in the heart of Ranchi city with excellent connectivity.",
    address: "Main Road, Ranchi, Jharkhand 834001",
    coordinates: [23.3441, 85.3096],
    bookingUrl: "https://www.booking.com/searchresults.html?ss=Capital+City+Hotel+Ranchi",
    gallery: [hotelRanchi, hotelRanchi, hotelRanchi],
    rooms: {
      ac: {
        images: [hotelRanchi],
        description: "Modern AC rooms with city views and business amenities.",
        amenities: ["Air Conditioning", "Free WiFi", "Room Service", "TV", "Work Desk"]
      },
      nonAc: {
        images: [hotelRanchi],
        description: "Budget-friendly non-AC rooms with essential amenities.",
        amenities: ["Fan", "Free WiFi", "TV"]
      },
      dormitory: {
        images: [hotelRanchi],
        description: "Shared dormitory accommodation for budget travelers.",
        amenities: ["Shared Bathroom", "Free WiFi", "Locker"]
      }
    }
  },
  
  // Deoghar District
  {
    id: "deoghar-1",
    name: "Temple View Hotel",
    rating: 4.3,
    image: hotelDeoghar,
    location: "Baidyanath Dham",
    district: "Deoghar",
    priceRange: "₹2,000 - ₹3,500",
    description: "Spiritual retreat with views of the famous Baidyanath Temple, perfect for pilgrims.",
    address: "Near Baidyanath Temple, Deoghar, Jharkhand 814112",
    coordinates: [24.4823, 86.6956],
    bookingUrl: "https://www.booking.com/searchresults.html?ss=Temple+View+Hotel+Deoghar",
    gallery: [hotelDeoghar, hotelDeoghar, hotelDeoghar],
    rooms: {
      ac: {
        images: [hotelDeoghar],
        description: "Peaceful AC rooms with temple views and spiritual ambiance.",
        amenities: ["Air Conditioning", "Free WiFi", "Room Service", "TV", "Temple View"]
      },
      nonAc: {
        images: [hotelDeoghar],
        description: "Simple non-AC rooms ideal for pilgrims and budget travelers.",
        amenities: ["Fan", "Free WiFi", "TV"]
      }
    }
  },
  
  // Jamshedpur District
  {
    id: "jamshedpur-1",
    name: "Steel City Grand",
    rating: 4.4,
    image: hotelJamshedpur,
    location: "Bistupur",
    district: "Jamshedpur",
    priceRange: "₹3,000 - ₹4,500",
    description: "Premium business hotel in the industrial heart of Jharkhand with modern facilities.",
    address: "Bistupur Main Road, Jamshedpur, Jharkhand 831001",
    coordinates: [22.8046, 86.2029],
    bookingUrl: "https://www.booking.com/searchresults.html?ss=Steel+City+Grand+Jamshedpur",
    gallery: [hotelJamshedpur, hotelJamshedpur, hotelJamshedpur],
    rooms: {
      ac: {
        images: [hotelJamshedpur],
        description: "Executive AC rooms with modern amenities and business facilities.",
        amenities: ["Air Conditioning", "Free WiFi", "Room Service", "TV", "Business Center Access"]
      },
      nonAc: {
        images: [hotelJamshedpur],
        description: "Standard non-AC rooms with essential amenities.",
        amenities: ["Fan", "Free WiFi", "TV"]
      }
    }
  },
  
  // Additional hotels for other districts
  {
    id: "bokaro-1",
    name: "Coal City Residency",
    rating: 4.1,
    image: hotelJamshedpur,
    location: "Sector 4",
    district: "Bokaro",
    priceRange: "₹2,200 - ₹3,800",
    description: "Modern hotel in the planned city of Bokaro with excellent amenities.",
    address: "Sector 4, Bokaro Steel City, Jharkhand 827004",
    coordinates: [23.6693, 86.1511],
    bookingUrl: "https://www.booking.com/searchresults.html?ss=Coal+City+Residency+Bokaro",
    gallery: [hotelJamshedpur, hotelJamshedpur, hotelJamshedpur],
    rooms: {
      ac: {
        images: [hotelJamshedpur],
        description: "Comfortable AC rooms with modern facilities.",
        amenities: ["Air Conditioning", "Free WiFi", "Room Service", "TV"]
      },
      nonAc: {
        images: [hotelJamshedpur],
        description: "Budget non-AC rooms with basic amenities.",
        amenities: ["Fan", "Free WiFi", "TV"]
      }
    }
  },
  
  {
    id: "hazaribagh-1",
    name: "Wildlife Retreat",
    rating: 4.6,
    image: hotelDeoghar,
    location: "Near National Park",
    district: "Hazaribagh",
    priceRange: "₹4,000 - ₹6,500",
    description: "Eco-friendly resort near Hazaribagh National Park, perfect for nature lovers.",
    address: "Hazaribagh National Park Road, Hazaribagh, Jharkhand 825301",
    coordinates: [23.9929, 85.3647],
    bookingUrl: "https://www.booking.com/searchresults.html?ss=Wildlife+Retreat+Hazaribagh",
    gallery: [hotelDeoghar, hotelDeoghar, hotelDeoghar],
    rooms: {
      ac: {
        images: [hotelDeoghar],
        description: "Luxury AC cottages with forest views and wildlife experiences.",
        amenities: ["Air Conditioning", "Free WiFi", "Room Service", "TV", "Forest View", "Safari Tours"]
      },
      nonAc: {
        images: [hotelDeoghar],
        description: "Eco-friendly non-AC cottages with natural cooling.",
        amenities: ["Fan", "Free WiFi", "TV", "Forest View"]
      }
    }
  }
];