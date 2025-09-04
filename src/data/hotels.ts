import hotelRanchi from "@/assets/hotel-ranchi.jpg";
import hotelDeoghar from "@/assets/hotel-deoghar.jpg";
import hotelJamshedpur from "@/assets/hotel-jamshedpur.jpg";
import hotelRaindew from "@/assets/hotel-raindew.jpg";
import hotelCapitolHill from "@/assets/hotel-capitol-hill.jpg";
import hotelTempleView from "@/assets/hotel-temple-view.jpg";
import hotelSteelPalace from "@/assets/hotel-steel-palace.jpg";
import hotelForestRetreat from "@/assets/hotel-forest-retreat.jpg";
import hotelHeritagePalace from "@/assets/hotel-heritage-palace.jpg";
import hotelLakeView from "@/assets/hotel-lake-view.jpg";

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
  },

  // More Ranchi Hotels  
  {
    id: "ranchi-3",
    name: "Hotel Raindew",
    rating: 4.7,
    image: hotelRaindew,
    location: "Lalpur",
    district: "Ranchi",
    priceRange: "₹4,200 - ₹6,800",
    description: "Premium luxury hotel with world-class amenities and exceptional service in the heart of Ranchi.",
    address: "Lalpur Road, Near Nucleus Mall, Ranchi, Jharkhand 834001",
    coordinates: [23.3441, 85.3096],
    bookingUrl: "https://www.booking.com/searchresults.html?ss=Hotel+Raindew+Ranchi",
    gallery: [hotelRaindew, hotelRaindew, hotelRaindew],
    rooms: {
      ac: {
        images: [hotelRaindew],
        description: "Luxurious AC suites with panoramic city views and premium amenities.",
        amenities: ["Air Conditioning", "Free WiFi", "Room Service", "TV", "Mini Bar", "Spa Access"]
      },
      nonAc: {
        images: [hotelRaindew],
        description: "Elegant non-AC rooms with modern furnishings and garden views.",
        amenities: ["Fan", "Free WiFi", "Room Service", "TV"]
      }
    }
  },
  {
    id: "ranchi-4", 
    name: "Capitol Hill Resort",
    rating: 4.8,
    image: hotelCapitolHill,
    location: "Hill Top Road",
    district: "Ranchi",
    priceRange: "₹5,500 - ₹8,200",
    description: "Exclusive hilltop resort offering breathtaking valley views and premium hospitality experience.",
    address: "Hill Top Road, Upper Bazaar, Ranchi, Jharkhand 834001",
    coordinates: [23.3558, 85.3347],
    bookingUrl: "https://www.booking.com/searchresults.html?ss=Capitol+Hill+Resort+Ranchi",
    gallery: [hotelCapitolHill, hotelCapitolHill, hotelCapitolHill],
    rooms: {
      ac: {
        images: [hotelCapitolHill],
        description: "Spectacular AC rooms with valley views and luxury amenities.",
        amenities: ["Air Conditioning", "Free WiFi", "Room Service", "TV", "Balcony", "Valley View", "Mini Bar"]
      },
      nonAc: {
        images: [hotelCapitolHill],
        description: "Comfortable non-AC rooms with hill station charm.",
        amenities: ["Fan", "Free WiFi", "Room Service", "TV", "Mountain View"]
      }
    }
  },

  // More Deoghar Hotels
  {
    id: "deoghar-2",
    name: "Sacred Temple View",
    rating: 4.4,
    image: hotelTempleView,
    location: "Temple Road",
    district: "Deoghar",
    priceRange: "₹2,800 - ₹4,200",
    description: "Peaceful hotel with direct temple views, perfect for spiritual seekers and pilgrims.",
    address: "Temple Road, Near Baba Baidyanath Temple, Deoghar, Jharkhand 814112",
    coordinates: [24.4823, 86.6956],
    bookingUrl: "https://www.booking.com/searchresults.html?ss=Sacred+Temple+View+Deoghar",
    gallery: [hotelTempleView, hotelTempleView, hotelTempleView],
    rooms: {
      ac: {
        images: [hotelTempleView],
        description: "Serene AC rooms with temple views and spiritual atmosphere.",
        amenities: ["Air Conditioning", "Free WiFi", "Room Service", "TV", "Temple View", "Prayer Room"]
      },
      nonAc: {
        images: [hotelTempleView],
        description: "Simple non-AC rooms for budget-conscious pilgrims.",
        amenities: ["Fan", "Free WiFi", "TV", "Temple View"]
      }
    }
  },

  // More Jamshedpur Hotels
  {
    id: "jamshedpur-2",
    name: "Steel Palace Hotel",
    rating: 4.5,
    image: hotelSteelPalace,
    location: "Sakchi",
    district: "Jamshedpur",
    priceRange: "₹3,800 - ₹5,500",
    description: "Contemporary business hotel designed for corporate travelers and steel industry professionals.",
    address: "Sakchi Market Area, Jamshedpur, Jharkhand 831001", 
    coordinates: [22.8046, 86.2029],
    bookingUrl: "https://www.booking.com/searchresults.html?ss=Steel+Palace+Hotel+Jamshedpur",
    gallery: [hotelSteelPalace, hotelSteelPalace, hotelSteelPalace],
    rooms: {
      ac: {
        images: [hotelSteelPalace],
        description: "Modern AC rooms with business facilities and urban views.",
        amenities: ["Air Conditioning", "Free WiFi", "Room Service", "TV", "Work Desk", "Business Center"]
      },
      nonAc: {
        images: [hotelSteelPalace],
        description: "Comfortable non-AC rooms with essential business amenities.",
        amenities: ["Fan", "Free WiFi", "TV", "Work Desk"]
      }
    }
  },

  // More Bokaro Hotels
  {
    id: "bokaro-2",
    name: "Heritage Palace Bokaro",
    rating: 4.3,
    image: hotelHeritagePalace,
    location: "Sector 1",
    district: "Bokaro", 
    priceRange: "₹3,200 - ₹4,800",
    description: "Heritage-style hotel combining traditional architecture with modern comfort in planned city.",
    address: "Sector 1, City Centre, Bokaro Steel City, Jharkhand 827001",
    coordinates: [23.6693, 86.1511],
    bookingUrl: "https://www.booking.com/searchresults.html?ss=Heritage+Palace+Bokaro",
    gallery: [hotelHeritagePalace, hotelHeritagePalace, hotelHeritagePalace],
    rooms: {
      ac: {
        images: [hotelHeritagePalace],
        description: "Elegant AC rooms with heritage décor and modern amenities.",
        amenities: ["Air Conditioning", "Free WiFi", "Room Service", "TV", "Heritage Décor"]
      },
      nonAc: {
        images: [hotelHeritagePalace],
        description: "Traditional non-AC rooms with vintage charm.",
        amenities: ["Fan", "Free WiFi", "TV", "Traditional Décor"]
      }
    }
  },

  // More Hazaribagh Hotels
  {
    id: "hazaribagh-2",
    name: "Forest Retreat Resort",
    rating: 4.7,
    image: hotelForestRetreat,
    location: "National Park Road",
    district: "Hazaribagh",
    priceRange: "₹4,500 - ₹7,200",
    description: "Eco-luxury resort nestled in dense forests, offering wildlife experiences and nature immersion.",
    address: "Hazaribagh National Park Road, Forest Area, Hazaribagh, Jharkhand 825301",
    coordinates: [23.9929, 85.3647],
    bookingUrl: "https://www.booking.com/searchresults.html?ss=Forest+Retreat+Resort+Hazaribagh",
    gallery: [hotelForestRetreat, hotelForestRetreat, hotelForestRetreat],
    rooms: {
      ac: {
        images: [hotelForestRetreat],
        description: "Luxury forest cottages with AC and wildlife viewing decks.",
        amenities: ["Air Conditioning", "Free WiFi", "Room Service", "TV", "Forest View", "Wildlife Deck", "Nature Trails"]
      },
      nonAc: {
        images: [hotelForestRetreat],
        description: "Eco-friendly cottages with natural ventilation and forest ambiance.",
        amenities: ["Fan", "Free WiFi", "TV", "Forest View", "Nature Trails"]
      }
    }
  },

  // Dhanbad District
  {
    id: "dhanbad-1",
    name: "Lake View Resort",
    rating: 4.4,
    image: hotelLakeView,
    location: "Maithon Dam",
    district: "Dhanbad",
    priceRange: "₹3,600 - ₹5,400",
    description: "Scenic lakeside resort offering water activities and tranquil mountain views.",
    address: "Maithon Dam Road, Dhanbad, Jharkhand 828207",
    coordinates: [23.6888, 86.8511],
    bookingUrl: "https://www.booking.com/searchresults.html?ss=Lake+View+Resort+Dhanbad",
    gallery: [hotelLakeView, hotelLakeView, hotelLakeView],
    rooms: {
      ac: {
        images: [hotelLakeView],
        description: "Premium AC rooms with panoramic lake views and water sport access.",
        amenities: ["Air Conditioning", "Free WiFi", "Room Service", "TV", "Lake View", "Boating", "Fishing"]
      },
      nonAc: {
        images: [hotelLakeView],
        description: "Comfortable non-AC rooms with lake views and nature access.",
        amenities: ["Fan", "Free WiFi", "TV", "Lake View"]
      }
    }
  },

  // Gumla District  
  {
    id: "gumla-1",
    name: "Tribal Heritage Resort",
    rating: 4.2,
    image: hotelForestRetreat,
    location: "Tribal Village",
    district: "Gumla",
    priceRange: "₹2,800 - ₹4,200",
    description: "Authentic tribal culture experience with traditional hospitality and local cuisine.",
    address: "Village Road, Gumla District, Jharkhand 835207",
    coordinates: [23.0413, 84.5419],
    bookingUrl: "https://www.booking.com/searchresults.html?ss=Tribal+Heritage+Resort+Gumla",
    gallery: [hotelForestRetreat, hotelForestRetreat, hotelForestRetreat],
    rooms: {
      ac: {
        images: [hotelForestRetreat],
        description: "Cultural AC rooms with tribal art and modern comfort.",
        amenities: ["Air Conditioning", "Free WiFi", "Room Service", "TV", "Cultural Shows", "Local Cuisine"]
      },
      nonAc: {
        images: [hotelForestRetreat],
        description: "Traditional non-AC cottages with authentic tribal architecture.",
        amenities: ["Fan", "Free WiFi", "TV", "Cultural Experience"]
      }
    }
  },

  // Simdega District
  {
    id: "simdega-1", 
    name: "Hill Station Lodge",
    rating: 4.1,
    image: hotelCapitolHill,
    location: "Hill Station",
    district: "Simdega",
    priceRange: "₹2,400 - ₹3,600",
    description: "Cozy hill station lodge offering mountain treks and scenic valley views.",
    address: "Hill Station Road, Simdega, Jharkhand 835223",
    coordinates: [22.6173, 84.4251],
    bookingUrl: "https://www.booking.com/searchresults.html?ss=Hill+Station+Lodge+Simdega",
    gallery: [hotelCapitolHill, hotelCapitolHill, hotelCapitolHill],
    rooms: {
      ac: {
        images: [hotelCapitolHill],
        description: "Cozy AC rooms with mountain views and trekking access.",
        amenities: ["Air Conditioning", "Free WiFi", "Room Service", "TV", "Mountain View", "Trekking Guides"]
      },
      nonAc: {
        images: [hotelCapitolHill],
        description: "Simple non-AC rooms perfect for mountain adventurers.",
        amenities: ["Fan", "Free WiFi", "TV", "Mountain View"]
      }
    }
  }
];