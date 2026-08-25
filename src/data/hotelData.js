// Central Hotel Data for PRIMOS HOTEL & RESORT

export const HOTEL_INFO = {
  name: "PRIMOS HOTEL & RESORT",
  shortName: "PRIMOS HOTEL",
  initials: "PH",
  tagline: "Experience Comfort. Discover Luxury.",
  subheading: "Your perfect sanctuary for relaxation, business, family moments, and unforgettable 5-star hospitality.",
  phone: "+1 (800) 774-6670",
  receptionPhone: "+1 (800) 774-6671 (24/7 Desk)",
  whatsapp: "+1 (800) 774-6670",
  whatsappUrl: "https://wa.me/18007746670?text=Hello%20Primos%20Hotel,%20I%20would%20like%20to%20inquire%20about%20a%20reservation.",
  email: "reservations@primoshotel.com",
  conciergeEmail: "concierge@primoshotel.com",
  address: "742 Oceanfront Boulevard, Coastal Haven, CA 90291",
  coordinates: "34.0195° N, 118.4912° W",
  checkIn: "3:00 PM",
  checkOut: "12:00 PM",
  reception: "24/7 Front Desk & Concierge",
};

export const HOTEL_STATS = [
  { value: "50+", label: "Luxury Rooms & Suites", icon: "BedDouble" },
  { value: "12+", label: "World-Class Facilities", icon: "Sparkles" },
  { value: "24/7", label: "Dedicated Concierge", icon: "Clock" },
  { value: "99.8%", label: "Guest Satisfaction", icon: "Award" },
];

export const HOTEL_ROOMS = [
  {
    id: "standard-room",
    name: "Standard Room",
    category: "Rooms",
    type: "Standard",
    price: 180,
    rating: 4.8,
    reviewsCount: 142,
    size: "32 m² / 344 sq ft",
    bed: "1 Queen Bed or 2 Twin Beds",
    guests: "2 Adults",
    maxGuests: 2,
    view: "Courtyard & Garden View",
    floor: "Floors 1-3",
    description: "Carefully designed for comfort and tranquility, our Standard Room offers plush premium bedding, an ergonomic workstation, high-speed Wi-Fi, and a spa-inspired marble bathroom.",
    heroImage: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=80"
    ],
    features: [
      "Plush Queen Bed with Egyptian Linen",
      "Private Marble Bathroom with Rain Shower",
      "High-Speed Fiber Wi-Fi (500 Mbps)",
      "55\" 4K Smart TV with Streaming Apps",
      "Individually Controlled Climate Control",
      "Complimentary Nespresso Coffee & Tea Bar",
      "Soundproof Double-Glazed Windows",
      "Electronic Safe & In-Room Ironing"
    ],
    amenitiesIcons: ["Wifi", "Tv", "Wind", "Coffee", "ShieldCheck", "Sparkles"]
  },
  {
    id: "deluxe-room",
    name: "Deluxe King Room",
    category: "Rooms",
    type: "Deluxe",
    price: 260,
    rating: 4.9,
    reviewsCount: 238,
    size: "42 m² / 452 sq ft",
    bed: "1 California King Bed",
    guests: "2 Adults + 1 Child",
    maxGuests: 3,
    view: "Partial Ocean & Poolside View",
    floor: "Floors 3-6",
    description: "An oasis of luxury offering a private furnished balcony, California King bed, deep soaking tub, and bespoke organic bath amenities with panoramic resort vistas.",
    heroImage: "https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80"
    ],
    features: [
      "California King Bed with Down Pillow Menu",
      "Private Furnished Sun Balcony",
      "Deep Soaking Freestanding Bathtub & Rain Shower",
      "65\" 4K Ultra HD Smart TV",
      "High-Speed Fiber Wi-Fi",
      "Fully Stocked Artisan Mini Bar",
      "24/7 Complimentary Room Dining Service",
      "Plush Bathrobes & Diptyque Toiletries"
    ],
    amenitiesIcons: ["Wifi", "Tv", "Wind", "Coffee", "Bath", "Maximize"]
  },
  {
    id: "family-room",
    name: "Family Comfort Suite",
    category: "Family",
    type: "Family",
    price: 340,
    rating: 4.95,
    reviewsCount: 184,
    size: "60 m² / 645 sq ft",
    bed: "1 King Bed + 2 Twin Beds (or Bunk Suite)",
    guests: "4-5 Guests (2 Adults, 3 Children)",
    maxGuests: 5,
    view: "Resort Gardens & Playground View",
    floor: "Floors 1-4",
    description: "Specially tailored for family vacations. Offers dual sleeping quarters, child-safe features, entertainment console, two full bathrooms, and ample space for games and relaxation.",
    heroImage: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80"
    ],
    features: [
      "Multiple Bed Configurations & Connecting Options",
      "Dual Luxury Bathrooms (Tub + Walk-in Shower)",
      "Kid-Friendly Amenities & Complimentary Baby Crib",
      "Interactive Smart Entertainment System",
      "Family Mini-Refrigerator & Microwave Station",
      "Spacious Walk-In Wardrobe & Luggage Storage",
      "Daily Kid's Club Access Included",
      "Garden-Facing Sun Terrace"
    ],
    amenitiesIcons: ["Users", "Wifi", "Tv", "Wind", "Bath", "Sparkles"]
  },
  {
    id: "executive-room",
    name: "Executive Business Suite",
    category: "Executive",
    type: "Executive",
    price: 390,
    rating: 4.92,
    reviewsCount: 156,
    size: "55 m² / 592 sq ft",
    bed: "1 King Bed",
    guests: "2 Adults",
    maxGuests: 2,
    view: "Skyline & Coastal Ocean View",
    floor: "Floors 7-9",
    description: "Engineered for discerning business travelers and executive leaders. Features dedicated conference desk, high-speed fiber uplink, executive lounge access, and private skyline terrace.",
    heroImage: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80"
    ],
    features: [
      "Dedicated Ergonomic Workspace with Herman Miller Seating",
      "VIP Access to Horizon Executive Club & Evening Cocktails",
      "Priority Boardroom & Meeting Sala Reservation",
      "65\" 4K Display with Wireless Casting & HDMI Dock",
      "Complimentary Express Garment Pressing & Shoe Shine",
      "Nespresso Vertuo & Premium Tea Selection",
      "Panoramic Floor-to-Ceiling Coastal Windows",
      "Valet Chauffeur & Airport Transfer Priority"
    ],
    amenitiesIcons: ["Briefcase", "Wifi", "Tv", "Wind", "Coffee", "Award"]
  },
  {
    id: "presidential-suite",
    name: "Primos Presidential Suite",
    category: "Suites",
    type: "Suite",
    price: 650,
    rating: 5.0,
    reviewsCount: 92,
    size: "110 m² / 1,184 sq ft",
    bed: "1 Master King Bed + Dressing Salon",
    guests: "2-3 Adults",
    maxGuests: 3,
    view: "Unobstructed 180° Oceanfront Horizon",
    floor: "Penthouse Level (Floor 10)",
    description: "The crown jewel of Primos Hotel. An expansive penthouse suite boasting a grand living salon, private jacuzzi on the wraparound terrace, marble dining table, and 24/7 private butler.",
    heroImage: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80"
    ],
    features: [
      "Private Wraparound Terrace with Heated Hydrotherapy Jacuzzi",
      "Dedicated 24/7 Private Butler Service",
      "Grand Living Salon with Fireplace & Bang & Olufsen Sound",
      "Private 6-Person Marble Dining Suite & Bar",
      "Master Spa Bathroom with Steam Shower & Freestanding Tub",
      "Complimentary Chilled Champagne & Artisan Welcome Platter",
      "Full VIP Airport Limousine Transfers Included",
      "Unlimited Access to All Resort Facilities & Cabanas"
    ],
    amenitiesIcons: ["Crown", "Sparkles", "Wine", "Bath", "Wifi", "Maximize"]
  },
  {
    id: "luxury-apartment",
    name: "Two-Bedroom Serviced Apartment",
    category: "Apartments",
    type: "Apartment",
    price: 480,
    rating: 4.96,
    reviewsCount: 110,
    size: "95 m² / 1,022 sq ft",
    bed: "1 Master King + 1 Queen Bed",
    guests: "4-6 Guests",
    maxGuests: 6,
    view: "Resort Park & Ocean Panorama",
    floor: "Residence Wing",
    description: "The ultimate extended-stay residence. Features a gourmet kitchen with Miele appliances, separate living & dining zones, in-unit laundry, two en-suite bathrooms, and hotel housekeeping.",
    heroImage: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80"
    ],
    features: [
      "Full Gourmet Chef Kitchen (Induction, Oven, Dishwasher, Miele Fridge)",
      "Spacious Dining Area with Table for 6",
      "Expansive Living Lounge with 75\" Smart OLED TV",
      "Two Private En-Suite Bathrooms with Rain Showers",
      "Private In-Unit Washer & Dryer with Laundry Supplies",
      "Weekly or Daily Housekeeping according to preference",
      "Private Residence Elevator Keycard Access",
      "Complimentary Underground Reserved Parking Bay"
    ],
    amenitiesIcons: ["Home", "Utensils", "Wifi", "Tv", "Wind", "Car"]
  }
];

export const HOTEL_FACILITIES = [
  {
    id: "pool",
    title: "Infinity Swimming Pool",
    shortTitle: "Swimming Pool",
    tagline: "Relax, refresh, and soak in coastal tranquility",
    category: "Wellness & Leisure",
    icon: "Waves",
    hours: "6:00 AM - 10:00 PM Daily",
    image: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=1200&q=80",
    secondaryImage: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=1200&q=80",
    description: "Our signature heated infinity pool overlooks the sun-kissed horizon. Enjoy poolside loungers, luxury private cabanas, dedicated towel service, and refreshing craft cocktails served right to your sunbed.",
    highlights: ["Temperature-Controlled Heated Waters", "Private Luxury Daybeds & Cabanas", "Poolside Cocktail & Snack Bar", "Dedicated Shallow Family Splash Area", "Nighttime Ambient LED Lighting"]
  },
  {
    id: "restaurant",
    title: "The Azure Fine Dining",
    shortTitle: "Restaurant",
    tagline: "A culinary journey of world-class flavors",
    category: "Gastronomy",
    icon: "UtensilsCrossed",
    hours: "Breakfast: 6:30 - 10:30 AM | Lunch: 12:00 - 3:00 PM | Dinner: 6:00 - 11:00 PM",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80",
    secondaryImage: "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=1200&q=80",
    description: "Led by internationally acclaimed executive chefs, The Azure serves an exquisite fusion of Mediterranean and Pacific rim cuisine, using locally sourced organic produce, fresh catches of the day, and an award-winning cellar.",
    highlights: ["Gourmet International Breakfast Buffet", "A La Carte Seafood & Dry-Aged Steaks", "Sommelier-Curated Wine Cellar", "Al Fresco Ocean-View Terrace Dining", "Private Chef Table & Tasting Menus"]
  },
  {
    id: "bar",
    title: "The Horizon Sky Lounge & Bar",
    shortTitle: "Bar & Lounge",
    tagline: "Signature mixology with breathtaking sunset vistas",
    category: "Nightlife & Spirits",
    icon: "Wine",
    hours: "4:00 PM - 1:00 AM (2:00 AM Weekends)",
    image: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1200&q=80",
    secondaryImage: "https://images.unsplash.com/photo-1572116469696-31de0f17cc34?auto=format&fit=crop&w=1200&q=80",
    description: "Perched atop the 9th floor, The Horizon offers artisanal cocktails, vintage champagnes, and light tapas amidst chill-out lounge beats and mesmerizing sunset panoramas.",
    highlights: ["Artisan Craft Cocktails & Rare Whiskeys", "Live Acoustic & Jazz Nights (Thu-Sat)", "Heated Outdoor Firepit Seating", "Sunset Golden Hour Specials", "VIP Bottle Service & Reserved Booths"]
  },
  {
    id: "playground",
    title: "Kids Adventure Club & Playground",
    shortTitle: "Playground",
    tagline: "Fun, laughter, and safe adventures for young explorers",
    category: "Family & Kids",
    icon: "Smile",
    hours: "8:00 AM - 7:00 PM Daily",
    image: "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&w=1200&q=80",
    secondaryImage: "https://images.unsplash.com/photo-1566454825481-4e48f80aa4d7?auto=format&fit=crop&w=1200&q=80",
    description: "A secure, colorful wonderland with certified supervisors, custom wooden climbing towers, soft-play zones, creative arts & crafts workshops, and fun interactive games.",
    highlights: ["Certified Professional Child Supervisors", "Eco-Friendly Safe Wooden Play Structures", "Arts, Crafts & Interactive STEM Games", "Dedicated Toddler Soft-Play Zone", "Daily Themed Treasure Hunts & Storytime"]
  },
  {
    id: "parking",
    title: "Secure Valet & Electric Parking",
    shortTitle: "Parking",
    tagline: "Effortless arrival with 24/7 monitored valet bays",
    category: "Convenience",
    icon: "Car",
    hours: "24 Hours Monitored Valet",
    image: "https://images.unsplash.com/photo-1506521781263-d8422e82f27a?auto=format&fit=crop&w=1200&q=80",
    secondaryImage: "https://images.unsplash.com/photo-1590674899484-d5640e854abe?auto=format&fit=crop&w=1200&q=80",
    description: "Enjoy seamless arrival with our white-glove valet service, secure underground private parking garage with 24/7 CCTV surveillance, and high-speed Level 3 EV charging stations.",
    highlights: ["24/7 White-Glove Valet Assistance", "High-Speed Level 3 Universal EV Chargers", "Monitored CCTV Underground Protection", "Direct Elevator Access to All Floors", "Complimentary for All Resident Guests"]
  },
  {
    id: "garden",
    title: "Botanical Garden & Zen Sanctuary",
    shortTitle: "Garden & Lawn",
    tagline: "Lush tropical greenery and meditative relaxation paths",
    category: "Wellness & Nature",
    icon: "Palmtree",
    hours: "Open 24/7 for Peaceful Walks",
    image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=1200&q=80",
    secondaryImage: "https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=1200&q=80",
    description: "Stroll through 2 acres of meticulously manicured botanical flora, gentle koi ponds, shaded bamboo walkways, and open-air lawn cabanas perfect for afternoon reading and yoga.",
    highlights: ["2-Acre Manicured Tropical Flora", "Morning Sunrise Yoga Pavilion", "Gentle Waterfall & Koi Pond Sanctuary", "Illuminated Evening Lantern Walkways", "Private Garden Reading Gazebos"]
  },
  {
    id: "conference",
    title: "Grand Sala & Conference Hall",
    shortTitle: "Conference / Sala",
    tagline: "State-of-the-art corporate events and dream wedding celebrations",
    category: "Events & Business",
    icon: "Building2",
    hours: "Available on Reservation (24/7 Event Staff)",
    image: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80",
    secondaryImage: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1200&q=80",
    description: "Versatile modular ballrooms and boardroom suites equipped with 4K laser projection, studio sound, high-speed videoconferencing, banquet catering, and dedicated event planners.",
    highlights: ["Up to 450 Guest Banquet Capacity", "Modular Acoustic Partition Walls", "Cutting-Edge 4K Laser Projection & Sound", "Custom Gourmet Banquet Menus", "Dedicated Executive Event Concierge"]
  },
  {
    id: "apartments",
    title: "Primos Serviced Residences",
    shortTitle: "Apartments",
    tagline: "The comfort of home with 5-star hotel luxury",
    category: "Accommodations",
    icon: "Home",
    hours: "24/7 Dedicated Residential Concierge",
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80",
    secondaryImage: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80",
    description: "Independent luxury one and two-bedroom apartments with full designer kitchens, laundry appliances, expansive terraces, and full hotel service integration for short and long-term stays.",
    highlights: ["Designer Fully Equipped Kitchens", "In-Unit Washer & Dryer Facilities", "Private Residential Entrance & Elevators", "Daily or Flexible Housekeeping Options", "Full Access to Resort Amenities"]
  },
  {
    id: "wifi",
    title: "High-Speed Fiber Wi-Fi",
    shortTitle: "Wi-Fi & Connectivity",
    tagline: "Uninterrupted gigabit connectivity across the entire resort",
    category: "Technology",
    icon: "Wifi",
    hours: "24/7 Unrestricted Access",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1200&q=80",
    secondaryImage: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80",
    description: "Blazing fast fiber-optic connectivity with seamless roaming from your suite to the poolside cabanas, restaurant, and gardens with enterprise-grade security.",
    highlights: ["Gigabit Speeds up to 1 Gbps", "Zero-Deadzone Mesh Coverage", "Enterprise WPA3 Guest Security", "Unlimited Simultaneous Devices", "Complimentary for All Visitors"]
  },
  {
    id: "roomservice",
    title: "24/7 In-Room Dining Service",
    shortTitle: "Room Service",
    tagline: "Culinary delights delivered fresh to your door around the clock",
    category: "Dining Service",
    icon: "ConciergeBell",
    hours: "24 Hours / 7 Days a Week",
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80",
    secondaryImage: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80",
    description: "Enjoy hot breakfasts, gourmet dinners, late-night snacks, and fine wines presented with white-linen table service in the intimacy of your room or private terrace.",
    highlights: ["24-Hour Hot Kitchen Service", "White-Linen In-Room Setup", "Bespoke Breakfast in Bed Packages", "Late-Night Comfort Food Menu", "Express 30-Minute Delivery Guarantee"]
  },
  {
    id: "breakfast",
    title: "Artisan Gourmet Breakfast",
    shortTitle: "Breakfast Buffet",
    tagline: "Freshly baked pastries, live cooking stations, and organic harvests",
    category: "Gastronomy",
    icon: "Coffee",
    hours: "6:30 AM - 10:30 AM Daily",
    image: "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&w=1200&q=80",
    secondaryImage: "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=1200&q=80",
    description: "Start each day inspired with farm-fresh organic eggs, house-made French croissants, cold-pressed vitality juices, Belgian waffles, cured charcuterie, and specialty barista brews.",
    highlights: ["Live Egg & Omelet Culinary Stations", "Fresh Artisan Bakery & Gluten-Free Choices", "Cold-Pressed Detox Juices & Smoothies", "Specialty Barista Espresso & Matcha", "Complimentary with Deluxe & Suite Bookings"]
  },
  {
    id: "security",
    title: "24/7 Security & Keycard Protection",
    shortTitle: "Security & Safety",
    tagline: "Complete peace of mind with continuous professional surveillance",
    category: "Safety",
    icon: "ShieldCheck",
    hours: "24/7 On-Duty Security Guard & CCTV",
    image: "https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=1200&q=80",
    secondaryImage: "https://images.unsplash.com/photo-1506521781263-d8422e82f27a?auto=format&fit=crop&w=1200&q=80",
    description: "Your safety and privacy are our top priority. We feature encrypted RFID elevator keycards, 24/7 trained security staff, in-room digital biometric safes, and discreet CCTV coverage.",
    highlights: ["24/7 Trained Hospitality Security Team", "Encrypted RFID Floor-Restricted Elevators", "In-Room High-Capacity Digital Safes", "Comprehensive Emergency First-Aid Response", "Secure Private Gated Perimeter"]
  }
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: "Eleanor & Marcus Vance",
    location: "London, United Kingdom",
    role: "Anniversary Getaway",
    rating: 5,
    date: "August 2026",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80",
    title: "Pure perfection from arrival to departure",
    comment: "Primos Hotel exceeded every expectation. The infinity pool sunset view was breathtaking, and dinner at The Azure was Michelin-level. The staff anticipated our every wish. We will definitely return next summer!"
  },
  {
    id: 2,
    name: "David Chen",
    location: "San Francisco, USA",
    role: "Executive Business Traveler",
    rating: 5,
    date: "July 2026",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80",
    title: "The premier standard for luxury and connectivity",
    comment: "The Executive Suite provided the ideal environment for my business meetings. The fiber Wi-Fi is blazing fast, the concierge arranged flawless chauffeur transport, and the Horizon lounge was perfect for evening unwind."
  },
  {
    id: 3,
    name: "Sophia & Liam Hartmann",
    location: "Zurich, Switzerland",
    role: "Family Holiday with 2 Kids",
    rating: 5,
    date: "June 2026",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80",
    title: "An absolute paradise for families!",
    comment: "Finding a hotel that combines authentic 5-star elegance with genuine family-friendliness is rare. The Kids Club staff were wonderful, the Family Suite was huge, and our children had an unforgettable time at the playground."
  },
  {
    id: 4,
    name: "Isabella Rossi",
    location: "Milan, Italy",
    role: "Solo Leisure Traveler",
    rating: 5,
    date: "May 2026",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=300&q=80",
    title: "Bespoke hospitality and tranquil luxury",
    comment: "The botanical gardens and poolside cabanas felt like a private sanctuary. Every detail—from the Egyptian cotton linens to the breakfast bakery—was curated with absolute refinement."
  }
];

export const GALLERY_ITEMS = [
  {
    id: "gal-1",
    title: "Oceanfront Infinity Pool at Golden Hour",
    category: "Pool",
    image: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=1200&q=80",
    caption: "Sunset overlooking the coastal horizon from our heated infinity pool."
  },
  {
    id: "gal-2",
    title: "The Grand Hotel Facade & Entrance",
    category: "Exterior",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80",
    caption: "Architectural grandeur welcomes guests into Primos Hotel & Resort."
  },
  {
    id: "gal-3",
    title: "Primos Presidential Penthouse Suite",
    category: "Rooms",
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80",
    caption: "Expansive luxury living area in our signature penthouse suite."
  },
  {
    id: "gal-4",
    title: "The Azure Restaurant Gourmet Dining",
    category: "Restaurant",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80",
    caption: "Refined atmospheric dining under curated ambient lighting."
  },
  {
    id: "gal-5",
    title: "The Horizon Rooftop Lounge & Bar",
    category: "Bar",
    image: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1200&q=80",
    caption: "Artisan mixology and signature cocktails on the 9th floor."
  },
  {
    id: "gal-6",
    title: "Serviced Apartment Living Salon",
    category: "Apartments",
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80",
    caption: "Spacious residence with designer furniture and open layout."
  },
  {
    id: "gal-7",
    title: "Grand Sala Wedding & Banquet Setup",
    category: "Events",
    image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1200&q=80",
    caption: "Elegant banquet arrangement for high-profile gala celebrations."
  },
  {
    id: "gal-8",
    title: "Lush Botanical Zen Gardens",
    category: "Garden",
    image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=1200&q=80",
    caption: "Tranquil walking paths surrounded by tropical greenery."
  },
  {
    id: "gal-9",
    title: "Kids Adventure Playground Area",
    category: "Playground",
    image: "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&w=1200&q=80",
    caption: "Safe outdoor play spaces for families and children."
  },
  {
    id: "gal-10",
    title: "Executive Conference Boardroom",
    category: "Conference",
    image: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80",
    caption: "High-tech boardroom setup with 4K laser display."
  },
  {
    id: "gal-11",
    title: "Luxury Marble Bathroom with Soaking Tub",
    category: "Interior",
    image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80",
    caption: "Spa-grade marble bathroom fixtures and walk-in rain shower."
  },
  {
    id: "gal-12",
    title: "Grand Marble Reception Lobby",
    category: "Interior",
    image: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=80",
    caption: "24/7 concierge welcome foyer with soaring ceilings."
  },
  {
    id: "gal-13",
    title: "Deluxe King Bed with Scenic Balcony",
    category: "Rooms",
    image: "https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=1200&q=80",
    caption: "Comfortable California King bed bathed in natural morning light."
  },
  {
    id: "gal-14",
    title: "Artisan Breakfast Buffet Presentation",
    category: "Restaurant",
    image: "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&w=1200&q=80",
    caption: "Freshly baked pastries, exotic fruits, and gourmet selections."
  },
  {
    id: "gal-15",
    title: "Hotel Night View & Illuminated Grounds",
    category: "Exterior",
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80",
    caption: "Atmospheric evening illumination around the pool and resort grounds."
  },
  {
    id: "gal-16",
    title: "Serviced Apartment Gourmet Kitchen",
    category: "Apartments",
    image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80",
    caption: "Fully equipped modern kitchen with induction stove and island bar."
  }
];

export const FAQS = [
  {
    question: "What are the standard check-in and check-out times?",
    answer: "Standard check-in begins at 3:00 PM and check-out is until 12:00 PM (noon). Early check-in and late check-out can be requested upon booking subject to availability. Our 24/7 Front Desk is always available for late arrivals."
  },
  {
    question: "Is breakfast included in the room reservation?",
    answer: "Artisan buffet breakfast at The Azure is complimentary for all Deluxe, Executive, Suite, and Apartment bookings. Guests in Standard Rooms may add our gourmet breakfast package at booking for a special rate of $25/person."
  },
  {
    question: "What is your cancellation and modification policy?",
    answer: "We offer free cancellation up to 48 hours prior to your scheduled check-in date. Cancellations made within 48 hours of arrival will incur a charge equivalent to one night's stay."
  },
  {
    question: "Is parking available at Primos Hotel?",
    answer: "Yes, we provide complimentary 24/7 monitored valet and underground secure parking for all resident guests. We also feature high-speed Level 3 universal EV charging stations."
  },
  {
    question: "Do you provide airport transfer services?",
    answer: "Yes, our private luxury chauffeur service is available 24/7 from all major regional and international airports. You can select this option in our reservation booking form or contact our concierge directly."
  },
  {
    question: "Are pets permitted at the resort?",
    answer: "We welcome well-trained small dogs (up to 15 kg / 33 lbs) in designated pet-friendly rooms and garden suites with complimentary pet beds and gourmet bowls upon request."
  }
];
