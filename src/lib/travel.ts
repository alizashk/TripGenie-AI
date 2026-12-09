
export interface TripInput {
  destination: string;
  startingCity: string;
  departure: string;
  returnDate: string;
  travellers: number;
  budget: number;
  style: string;
  interests: string[];
}

export interface Trip extends TripInput {
  id: string;
  days: number;
  tripPlan?: string;
}

export const initialTrip: Trip = {
  id: "sample-bali",
  destination: "Bali",
  startingCity: "Mumbai",
  departure: "2027-01-15",
  returnDate: "2027-01-19",
  travellers: 2,
  budget: 60000,
  style: "Balanced",
  interests: ["Nature", "Food & culture"],
  days: 5,
};

export const destinations = [
  {
    name: "Bali",
    country: "Indonesia",
    label: "Tropical escape",
    price: 35000,
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=700&q=85",
    tag: "Popular",
    description: "Island temples, emerald rice terraces and beautiful beaches.",
  },
  {
    name: "Manali",
    country: "Himachal Pradesh, India",
    label: "Mountain retreat",
    price: 12000,
    image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=700&q=85",
    tag: "Adventure",
    description: "Snowy peaks, pine forests and peaceful mountain mornings.",
  },
  {
    name: "Goa",
    country: "India",
    label: "Beach getaway",
    price: 15000,
    image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=700&q=85",
    tag: "Trending",
    description: "Golden beaches, coastal food and beautiful sunsets.",
  },
  {
    name: "Jaipur",
    country: "Rajasthan, India",
    label: "Culture & heritage",
    price: 10000,
    image: "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=700&q=85",
    tag: "Culture",
    description: "Royal palaces, colorful bazaars and historic forts.",
  },
  {
    name: "Kerala",
    country: "India",
    label: "Backwater paradise",
    price: 18000,
    image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=700&q=85",
    tag: "Nature",
    description: "Beautiful backwaters, tea gardens and tropical greenery.",
  },
  {
    name: "Kashmir",
    country: "Jammu & Kashmir, India",
    label: "Heaven on earth",
    price: 22000,
    image: "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=700&q=85",
    tag: "Popular",
    description: "Snowy mountains, Dal Lake and beautiful valleys.",
  },
  {
    name: "Ladakh",
    country: "India",
    label: "Mountain adventure",
    price: 25000,
    image: "https://images.unsplash.com/photo-1566740933430-b5e70b06d2d5?auto=format&fit=crop&w=700&q=85",
    tag: "Adventure",
    description: "High-altitude lakes, monasteries and dramatic landscapes.",
  },
  {
    name: "Shimla",
    country: "Himachal Pradesh, India",
    label: "Hill station",
    price: 12000,
    image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=700&q=85",
    tag: "Relaxation",
    description: "Mountain views, colonial architecture and cool weather.",
  },
  {
    name: "Ooty",
    country: "Tamil Nadu, India",
    label: "Tea garden escape",
    price: 14000,
    image: "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=700&q=85",
    tag: "Nature",
    description: "Tea plantations, scenic train rides and misty hills.",
  },
  {
    name: "Udaipur",
    country: "Rajasthan, India",
    label: "City of lakes",
    price: 13000,
    image: "https://images.unsplash.com/photo-1606293926075-69a00dbfde81?auto=format&fit=crop&w=700&q=85",
    tag: "Culture",
    description: "Romantic lakes, royal palaces and beautiful architecture.",
  },
  {
    name: "Jaisalmer",
    country: "Rajasthan, India",
    label: "Desert adventure",
    price: 14000,
    image: "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=700&q=85",
    tag: "Adventure",
    description: "Golden forts, desert safaris and traditional culture.",
  },
  {
    name: "Rishikesh",
    country: "Uttarakhand, India",
    label: "Adventure & spirituality",
    price: 10000,
    image: "https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=700&q=85",
    tag: "Adventure",
    description: "River rafting, yoga retreats and Himalayan scenery.",
  },
  {
    name: "Darjeeling",
    country: "West Bengal, India",
    label: "Tea garden retreat",
    price: 16000,
    image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=700&q=85",
    tag: "Nature",
    description: "Tea estates, mountain views and charming toy trains.",
  },
  {
    name: "Andaman",
    country: "India",
    label: "Island paradise",
    price: 28000,
    image: "https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=700&q=85",
    tag: "Beach",
    description: "Crystal-clear waters, coral reefs and tropical islands.",
  },
  {
    name: "Mumbai",
    country: "Maharashtra, India",
    label: "City of dreams",
    price: 9000,
    image: "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=700&q=85",
    tag: "City",
    description: "Marine Drive, iconic landmarks and vibrant city life.",
  },
  {
    name: "Singapore",
    country: "Singapore",
    label: "Modern city escape",
    price: 55000,
    image: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=700&q=85",
    tag: "International",
    description: "Futuristic gardens, skyline views and amazing food.",
  },
  {
    name: "Dubai",
    country: "United Arab Emirates",
    label: "Luxury getaway",
    price: 50000,
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=700&q=85",
    tag: "Luxury",
    description: "Iconic skyscrapers, desert adventures and shopping.",
  },
  {
    name: "Bangkok",
    country: "Thailand",
    label: "Cultural city escape",
    price: 35000,
    image: "https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=700&q=85",
    tag: "International",
    description: "Golden temples, street food and lively markets.",
  },
  {
    name: "Maldives",
    country: "Maldives",
    label: "Island luxury",
    price: 65000,
    image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=700&q=85",
    tag: "Luxury",
    description: "Overwater villas, turquoise lagoons and white beaches.",
  },
  {
    name: "Paris",
    country: "France",
    label: "Romantic escape",
    price: 95000,
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=700&q=85",
    tag: "International",
    description: "Eiffel Tower, art museums and charming streets.",
  },
  {
    name: "Switzerland",
    country: "Europe",
    label: "Alpine wonderland",
    price: 120000,
    image: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=700&q=85",
    tag: "Nature",
    description: "Snowy mountains, scenic railways and alpine villages.",
  },
  {
    name: "London",
    country: "United Kingdom",
    label: "Historic city",
    price: 100000,
    image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=700&q=85",
    tag: "International",
    description: "Historic landmarks, museums and lively neighborhoods.",
  },
  {
    name: "Tokyo",
    country: "Japan",
    label: "Modern meets tradition",
    price: 85000,
    image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=700&q=85",
    tag: "International",
    description: "Neon streets, ancient temples and Japanese cuisine.",
  },
  {
    name: "Baku",
    country: "Azerbaijan",
    label: "Culture & architecture",
    price: 55000,
    image: "https://images.unsplash.com/photo-1603565816030-6b389eeb23cb?auto=format&fit=crop&w=700&q=85",
    tag: "International",
    description: "Old city charm, modern architecture and Caspian Sea views.",
  },
];

export function validateTrip(input: TripInput): string | null {
  if (!input.destination.trim() || !input.startingCity.trim()) {
    return "Please enter your destination and starting city.";
  }

  if (!input.departure || !input.returnDate || input.returnDate < input.departure) {
    return "Return date must be on or after your departure date.";
  }

  if (!Number.isFinite(input.travellers) || input.travellers < 1 || input.travellers > 20) {
    return "Choose between 1 and 20 travellers.";
  }

  if (!Number.isFinite(input.budget) || input.budget <= 0) {
    return "Please enter a budget greater than ₹0.";
  }

  return null;
}

export function tripDays(input: TripInput): number {
  return Math.max(
    1,
    Math.round(
      (Date.parse(input.returnDate) - Date.parse(input.departure)) / 86400000,
    ) + 1,
  );
}

export const budgetCategories = [
  { name: "Accommodation", percent: 40, token: "primary" },
  { name: "Food & drinks", percent: 20, token: "sky" },
  { name: "Transportation", percent: 20, token: "teal" },
  { name: "Activities", percent: 12, token: "violet" },
  { name: "Shopping", percent: 8, token: "gold" },
];

export function allocateBudget(total: number) {
  let allocated = 0;

  return budgetCategories.map((c, index) => {
    const amount =
      index === budgetCategories.length - 1
        ? total - allocated
        : Math.round((total * c.percent) / 100);

    allocated += amount;
    return { ...c, amount };
  });
}

export function packingItems(trip: TripInput) {
  const items = [
    "Photo ID / passport",
    "Travel tickets & reservations",
    "Wallet & payment cards",
    "Phone & charger",
    "Comfortable walking shoes",
    "Toiletries",
    "Personal medication",
    "Reusable water bottle",
    "Everyday outfits",
  ];

  const beachDestinations = ["Bali", "Goa", "Andaman", "Maldives"];
  const coldDestinations = [
    "Manali",
    "Kashmir",
    "Ladakh",
    "Shimla",
    "Ooty",
    "Darjeeling",
    "Switzerland",
  ];

  if (beachDestinations.includes(trip.destination)) {
    items.push("Swimwear", "Sunscreen & sunglasses", "Beach towel");
  }

  if (
    coldDestinations.includes(trip.destination) ||
    trip.interests.includes("Adventure")
  ) {
    items.push("Warm jacket", "Hiking shoes");
  }

  return items;
}

export const inr = (value: number) =>
  "₹" + value.toLocaleString("en-IN");

export function pageHead(title: string) {
  return {
    meta: [
      { title: `${title} | TripGenie AI` },
      {
        name: "description",
        content:
          "Your smart companion for every journey. Explore destinations and organize itineraries, budgets and packing in one beautiful travel planner.",
      },
      { property: "og:title", content: `${title} | TripGenie AI` },
      {
        property: "og:description",
        content: "Explore more. Plan better. Travel your way with TripGenie AI.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
