export interface Sector {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  link?: string;
}

export const sectors: Sector[] = [
  {
    id: "financial-services",
    title: "Financial Services",
    description: "Smart solutions to manage, grow, and secure wealth.",
    icon: "💼",
    color: "bg-purple-100",
    link: "/sectors/financial-services",
  },
  {
    id: "accountancy",
    title: "Accountancy",
    description: "Accurate accounting solutions for your business growth.",
    icon: "📊",
    color: "bg-blue-100",
    link: "/sectors/accountancy",
  },
  {
    id: "hospitality-tourism",
    title: "Hospitality and Tourism",
    description: "Experience comfort and adventure like never before.",
    icon: "🏨",
    color: "bg-yellow-100",
    link: "/sectors/hospitality-tourism",
  },
  {
    id: "energy",
    title: "Energy",
    description: "Powering a sustainable and brighter future ahead.",
    icon: "⚡",
    color: "bg-green-100",
    link: "/sectors/energy",
  },
  {
    id: "construction-real-estate",
    title: "Construction and Real Estate",
    description: "Building dreams and creating lasting investments.",
    icon: "🏗️",
    color: "bg-teal-100",
    link: "/sectors/construction-real-estate",
  },
  {
    id: "transport-logistics",
    title: "Transport and Logistics",
    description: "Delivering goods with speed, safety, and trust.",
    icon: "🚛",
    color: "bg-indigo-100",
    link: "/sectors/transport-logistics",
  },
  {
    id: "manufacturing",
    title: "Manufacturing",
    description: "Innovative manufacturing driving quality and growth.",
    icon: "🏭",
    color: "bg-orange-100",
    link: "/sectors/manufacturing",
  },
  {
    id: "healthcare",
    title: "Healthcare",
    description: "Caring for you with compassion and excellence.",
    icon: "🏥",
    color: "bg-pink-100",
    link: "/sectors/healthcare",
  },
  {
    id: "fintech",
    title: "Fintech",
    description: "Smart financial solutions for a digital future.",
    icon: "💳",
    color: "bg-cyan-100",
    link: "/sectors/fintech",
  },
  {
    id: "retail",
    title: "Retail",
    description: "Delivering quality products for every lifestyle.",
    icon: "🛍️",
    color: "bg-rose-100",
    link: "/sectors/retail",
  },
];

export const stats = {
  surveyResponses: "6000+",
  workshopsHeld: "85+",
  industryProviders: "350+",
};

export const testimonials = [
  {
    id: 1,
    text: "A rebrand is not typically done in a chaotic, archaic industry like ours, so their work has really set us apart. 10/10 for Hub's team.",
    author: "B. GORDON",
    position: "CEO & Founder, Archin Studio",
    avatar: "👨‍💼",
  },
  {
    id: 2,
    text: "Thanks for the support of Skills Bahrain team, who have been with our business for more than 3 years. A long journey with many exciting experiences and moments.",
    author: "D. SZOBOSLAI",
    position: "Project Management at Zumar Inc",
    avatar: "👨‍💻",
  },
  {
    id: 3,
    text: "Skills Bahrain ability to create high quality user interfaces stands out. It's something we placed a premium on. Exceeded.",
    author: "Skills Team",
    position: "Development Team",
    avatar: "👩‍💼",
  },
  {
    id: 4,
    text: "The Skills Bahrain team truly amplified our messaging through their expert use of visuals.",
    author: "J. ARRON",
    position: "President, NewZ JSC",
    avatar: "👨‍🎨",
  },
  {
    id: 5,
    text: "A rebrand is not typically done in a chaotic, archaic industry like ours, so their work has really set us apart. 10/10 for Hub's team.",
    author: "Founder, Archin Studio",
    position: "DON",
    avatar: "👩‍💻",
  },
];
