// Site content and data for Sweet Home Cakes

export interface Cake {
  id: number;
  name: string;
  description: string;
  price: string;
  category: 'all' | 'custom' | 'wedding' | 'daily-fresh' | 'seasonal';
  image: string;
}

export interface Testimonial {
  id: number;
  name: string;
  text: string;
  image: string;
  occasion: string;
}

export interface HowItWorksStep {
  id: number;
  title: string;
  description: string;
  icon: string;
}

export const siteInfo = {
  businessName: "Sweet Home Cakes",
  tagline: "Handcrafted Cakes, Baked Fresh at Home",
  city: "Chennai",
  whatsappNumber: "+919876543210",
  whatsappLink: "https://wa.me/919876543210",
};

export const hero = {
  headline: "Handcrafted Cakes, Baked Fresh at Home",
  subtext: `Custom designs for your biggest moments and everyday treats, delivered with care across ${siteInfo.city}.`,
  ctaText: "Browse Cakes →",
  ctaLink: "#cakes",
  backgroundImage: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1600&q=80",
};

export const cakeGallery = {
  heading: "Our Cakes",
  subtext: "Every cake is baked fresh to order — choose your favourite or let us create something custom just for you.",
};

export const categories = [
  { id: 'all', label: 'All' },
  { id: 'custom', label: 'Custom Cakes' },
  { id: 'wedding', label: 'Wedding Cakes' },
  { id: 'daily-fresh', label: 'Daily Fresh' },
  { id: 'seasonal', label: 'Seasonal' },
] as const;

export const cakes: Cake[] = [
  {
    id: 1,
    name: "Classic Chocolate Celebration",
    description: "Rich chocolate layers with smooth ganache — a crowd favourite for birthdays and gatherings.",
    price: "₹800",
    category: "daily-fresh",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 2,
    name: "Custom Birthday Cake",
    description: "Your design, your theme — we bring your vision to life with handcrafted details.",
    price: "From ₹1,200",
    category: "custom",
    image: "https://images.unsplash.com/photo-1558636508-e0db3814bd1d?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 3,
    name: "Three-Tier Wedding Cake",
    description: "Elegant tiered design for your special day — consultation included to match your wedding theme.",
    price: "From ₹4,500",
    category: "wedding",
    image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 4,
    name: "Vanilla Bean Delight",
    description: "Light, fluffy vanilla sponge with fresh cream — perfect for any celebration.",
    price: "₹700",
    category: "daily-fresh",
    image: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 5,
    name: "Red Velvet Romance",
    description: "Velvety red layers with cream cheese frosting — a timeless classic.",
    price: "₹900",
    category: "daily-fresh",
    image: "https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 6,
    name: "Fruit & Cream Fantasy",
    description: "Fresh seasonal fruits on light vanilla cream — refreshing and elegant.",
    price: "₹950",
    category: "seasonal",
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 7,
    name: "Custom Anniversary Cake",
    description: "Celebrate your love story with a personalized design that reflects your journey together.",
    price: "From ₹1,500",
    category: "custom",
    image: "https://images.unsplash.com/photo-1535254973040-607b474cb50d?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 8,
    name: "Butterscotch Bliss",
    description: "Caramel-infused layers with crunchy butterscotch — pure indulgence in every bite.",
    price: "₹850",
    category: "daily-fresh",
    image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 9,
    name: "Festive Special Cake",
    description: "Limited-time designs for Diwali, Christmas, and special occasions — pre-order to secure yours.",
    price: "From ₹1,000",
    category: "seasonal",
    image: "https://images.unsplash.com/photo-1607478900766-efe13248b125?auto=format&fit=crop&w=800&q=80"
  },
];

export const howItWorks: HowItWorksStep[] = [
  {
    id: 1,
    title: "Choose or Customize",
    description: "Browse our collection or share your custom design idea — we'll work with you to bring it to life.",
    icon: "search"
  },
  {
    id: 2,
    title: "Order via WhatsApp",
    description: "Send us a message with your chosen cake, date, and any special requests. We'll confirm details and pricing.",
    icon: "message-circle"
  },
  {
    id: 3,
    title: "Fresh Baked & Delivered",
    description: "Your cake is baked fresh on order day and delivered to your doorstep with care.",
    icon: "truck"
  },
];

export const howItWorksSection = {
  heading: "How It Works",
  subtext: "Ordering a handcrafted cake has never been easier — three simple steps from idea to celebration.",
};

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Priya Sharma",
    text: "The custom birthday cake for my daughter was beyond perfect! Everyone at the party kept asking where we got it. The flavour was incredible and the design matched our theme exactly.",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80",
    occasion: "Birthday Party"
  },
  {
    id: 2,
    name: "Rajesh Kumar",
    text: "We ordered a three-tier wedding cake and it was the highlight of our reception. Beautiful design, delicious taste, and delivered perfectly on time. Highly recommend!",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
    occasion: "Wedding Reception"
  },
  {
    id: 3,
    name: "Anitha Menon",
    text: "I've been ordering from Sweet Home Cakes for over a year now. The quality is consistently excellent and the chocolate cake is our family's absolute favourite.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
    occasion: "Regular Customer"
  },
];

export const testimonialsSection = {
  heading: "Customer Favourites",
  subtext: "Real celebrations, real joy — here's what our customers say about their Sweet Home Cakes experience.",
};

export const about = {
  heading: "Baked with Love, Every Single Time",
  story: `Sweet Home Cakes started in my home kitchen with a simple belief: every celebration deserves a cake that's made with care, using real ingredients, and baked fresh to order.

Today, we're proud to serve families across ${siteInfo.city} with custom designs and classic favourites — all handcrafted in small batches to ensure quality in every slice.`,
  promises: [
    {
      title: "Fresh, Never Frozen",
      description: "Every cake is baked on the day of delivery — no preservatives, no shortcuts."
    },
    {
      title: "Real Ingredients",
      description: "We use premium butter, fresh cream, and quality chocolate — you can taste the difference."
    },
    {
      title: "Custom Designs Welcome",
      description: "From simple elegance to elaborate themes, we love bringing your vision to life."
    },
  ],
  image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1200&q=80",
};

export const footer = {
  tagline: "Handcrafted cakes, baked fresh at home.",
  deliveryAreas: ["Anna Nagar", "T. Nagar", "Velachery", "Adyar", "OMR", "Porur"],
  hours: {
    weekday: "10:00 AM - 8:00 PM",
    weekend: "10:00 AM - 9:00 PM"
  },
  notice: "Orders require 24 hours advance notice. Custom cakes may need 2-3 days.",
  socialLinks: {
    instagram: "#",
    facebook: "#",
  }
};
