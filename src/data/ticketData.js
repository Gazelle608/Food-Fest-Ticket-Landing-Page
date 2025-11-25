export const ticketTiers = [
  {
    id: 1,
    name: "Bronze",
    price: 150,
    type: "basic",
    description: "Perfect for food enthusiasts on a budget",
    benefits: [
      "Event entry for one day",
      "5 food tasting tokens",
      "Access to main stage area",
      "Event guidebook"
    ],
    featured: false,
    isFavorited: false,
    available: true
  },
  {
    id: 2,
    name: "Silver",
    price: 290,
    type: "premium",
    description: "Great value with enhanced experiences",
    benefits: [
      "Event entry for both days",
      "10 food tasting tokens",
      "Access to VIP lounge area",
      "Commemorative glass",
      "Priority seating at demonstrations"
    ],
    featured: true,
    isFavorited: false,
    available: true
  },
  {
    id: 3,
    name: "Gold",
    price: 450,
    type: "premium",
    description: "The ultimate food festival experience",
    benefits: [
      "Event entry for both days",
      "Unlimited food tasting tokens",
      "Access to exclusive Gold lounge",
      "Meet & greet with celebrity chefs",
      "Gourmet gift bag",
      "Premium reserved seating"
    ],
    featured: false,
    isFavorited: false,
    available: true
  },
  {
    id: 4,
    name: "Platinum",
    price: 670,
    type: "vip",
    description: "Exclusive luxury experience",
    benefits: [
      "All Gold benefits plus",
      "Backstage access",
      "Private chef's table dinner",
      "Luxury transportation",
      "Personal concierge"
    ],
    featured: false,
    isFavorited: false,
    available: false
  }
];