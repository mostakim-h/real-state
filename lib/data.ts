// Centralized data for all sections

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Properties", href: "#properties" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Blog", href: "#blog" },
  { label: "Contact", href: "#contact" },
];

export const stats = [
  {
    value: "10+",
    label: "Years of Experience",
    icon: "trophy",
  },
  {
    value: "150+",
    label: "Properties Sold",
    icon: "home",
  },
  {
    value: "$500M+",
    label: "In Total Sales",
    icon: "chart",
  },
  {
    value: "98%",
    label: "Client Satisfaction",
    icon: "star",
  },
];

export const services = [
  {
    title: "Market Insight",
    description:
      "Deep analytical understanding of luxury real estate markets. We leverage data-driven insights to identify emerging opportunities and optimal timing for acquisitions and sales.",
    icon: "insight",
  },
  {
    title: "Personalized Strategy",
    description:
      "Bespoke real estate strategies tailored to your unique goals. From portfolio diversification to legacy planning, we craft approaches that align with your vision.",
    icon: "strategy",
  },
  {
    title: "Luxury Home Expertise",
    description:
      "Unparalleled knowledge of premium properties and architectural excellence. We connect discerning clients with homes that embody sophistication and timeless design.",
    icon: "luxury",
  },
];

export const properties = [
  {
    id: 1,
    title: "The Azure Waterfront Estate",
    location: "Malibu, California",
    price: "$12,500,000",
    beds: 6,
    baths: 8,
    sqft: "8,500",
    image: "/images/property-1.png",
    featured: true,
  },
  {
    id: 2,
    title: "Modern Glass Residence",
    location: "Beverly Hills, CA",
    price: "$8,900,000",
    beds: 5,
    baths: 6,
    sqft: "6,200",
    image: "/images/property-2.png",
    featured: false,
  },
  {
    id: 3,
    title: "Hillside Panorama Villa",
    location: "Hollywood Hills, CA",
    price: "$15,200,000",
    beds: 7,
    baths: 9,
    sqft: "10,400",
    image: "/images/property-3.png",
    featured: false,
  },
  {
    id: 4,
    title: "The Skyline Penthouse",
    location: "Manhattan, New York",
    price: "$22,000,000",
    beds: 4,
    baths: 5,
    sqft: "5,800",
    image: "/images/property-4.png",
    featured: false,
  },
  {
    id: 5,
    title: "Oceanview Contemporary",
    location: "Miami Beach, FL",
    price: "$9,750,000",
    beds: 5,
    baths: 7,
    sqft: "7,100",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80",
    featured: false,
  },
  {
    id: 6,
    title: "Desert Oasis Retreat",
    location: "Scottsdale, AZ",
    price: "$6,400,000",
    beds: 4,
    baths: 5,
    sqft: "5,500",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
    featured: false,
  },
];

export const testimonials = [
  {
    name: "Victoria Harrington",
    role: "CEO, Harrington Capital",
    text: "Landmarka's attention to detail and market expertise is unmatched. They found us our dream waterfront estate in half the time we expected. A truly white-glove experience.",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    rating: 5,
  },
  {
    name: "James Whitmore",
    role: "Founder, Whitmore Ventures",
    text: "The level of professionalism and discretion at Landmarka is extraordinary. They understood our needs perfectly and delivered beyond expectations. Our penthouse is everything we dreamed of.",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    rating: 5,
  },
  {
    name: "Sarah Chen",
    role: "Art Director",
    text: "Working with Landmarka was a revelation. Their curated selection of properties showed they truly understood our aesthetic. The entire process felt effortless and luxurious.",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
    rating: 5,
  },
];

export const awards = [
  {
    year: "2024",
    title: "Best Luxury Real Estate Agency",
    organization: "International Property Awards",
  },
  {
    year: "2023",
    title: "Top 1% of Agents Nationwide",
    organization: "National Association of Realtors",
  },
  {
    year: "2023",
    title: "Excellence in Client Service",
    organization: "Luxury Portfolio International",
  },
  {
    year: "2022",
    title: "Most Innovative Brokerage",
    organization: "Real Estate Innovation Awards",
  },
  {
    year: "2022",
    title: "Platinum Sales Achievement",
    organization: "Christie's International Real Estate",
  },
];

export const blogPosts = [
  {
    id: 1,
    title: "The Future of Luxury Living: 2024 Trends",
    excerpt:
      "Discover the architectural innovations and design philosophies shaping tomorrow's most coveted residences.",
    date: "March 15, 2024",
    category: "Trends",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&q=80",
    readTime: "5 min read",
  },
  {
    id: 2,
    title: "Investment Guide: Premium Real Estate Markets",
    excerpt:
      "An insider's perspective on the most promising luxury markets and strategic acquisition approaches.",
    date: "March 8, 2024",
    category: "Investment",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&q=80",
    readTime: "7 min read",
  },
  {
    id: 3,
    title: "Architectural Masterpieces: Homes as Art",
    excerpt:
      "Exploring properties where visionary architecture transforms living spaces into extraordinary works of art.",
    date: "February 28, 2024",
    category: "Architecture",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80",
    readTime: "4 min read",
  },
];

export const socialLinks = [
  { platform: "Instagram", href: "#" },
  { platform: "Facebook", href: "#" },
  { platform: "LinkedIn", href: "#" },
  { platform: "Twitter", href: "#" },
];

export const footerLinks = {
  company: [
    { label: "About Us", href: "#about" },
    { label: "Our Team", href: "#" },
    { label: "Careers", href: "#" },
    { label: "Press", href: "#" },
  ],
  services: [
    { label: "Buy", href: "#" },
    { label: "Sell", href: "#" },
    { label: "Rent", href: "#" },
    { label: "Consultation", href: "#contact" },
  ],
  resources: [
    { label: "Blog", href: "#blog" },
    { label: "Market Reports", href: "#" },
    { label: "Guides", href: "#" },
    { label: "FAQ", href: "#" },
  ],
};
