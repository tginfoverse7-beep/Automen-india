export interface BlogPost {
  id: string;
  title: string;
  category: string;
  excerpt: string;
  content: string;
  image: string;
  date: string;
  author: string;
  readTime: string;
}

export const categories = [
  'Luxury Car Maintenance',
  'AC Repair',
  'Engine Repair',
  'Car Detailing',
  'Ceramic Coating',
  'Paint Protection Film',
  'Body Shop Repair',
  'Insurance Claims',
  'BMW Service',
  'Audi Service',
  'Mercedes Service',
];

export const blogPosts: BlogPost[] = [
  {
    id: 'best-luxury-car-service-at-home-in-delhi-ncr',
    title: 'Best Luxury Car Service at Home in Delhi NCR',
    category: 'Luxury Car Maintenance',
    excerpt: 'Discover why doorstep luxury car servicing is becoming the preferred choice for busy professionals in Delhi NCR.',
    content: 'Long form content goes here detailing the ease of doorstep service...',
    image: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?q=80&w=2874&auto=format&fit=crop',
    date: 'Oct 15, 2023',
    author: 'Rahul Sharma',
    readTime: '5 min read',
  },
  {
    id: 'signs-your-bmw-needs-immediate-service',
    title: 'Signs Your BMW Needs Immediate Service',
    category: 'BMW Service',
    excerpt: 'Is your BMW trying to tell you something? Learn the top 5 warning signs that indicate immediate maintenance is required.',
    content: 'Details on BMW specific warning indicators and maintenance schedules...',
    image: 'https://images.unsplash.com/photo-1555353540-64fd8b0ebd23?q=80&w=2940&auto=format&fit=crop',
    date: 'Oct 10, 2023',
    author: 'Vikram Singh',
    readTime: '4 min read',
  },
  {
    id: 'why-ceramic-coating-protects-luxury-cars',
    title: 'Why Ceramic Coating Protects Luxury Cars',
    category: 'Ceramic Coating',
    excerpt: 'Understand the science behind 9H ceramic coating and why it is essential for the harsh Delhi climate.',
    content: 'Ceramic coating provides a hydrophobic layer that protects paint from...',
    image: 'https://images.unsplash.com/photo-1601362840469-51e4d8d58785?q=80&w=2940&auto=format&fit=crop',
    date: 'Oct 05, 2023',
    author: 'Automen Editorial Team',
    readTime: '6 min read',
  },
  {
    id: 'common-mercedes-ac-problems',
    title: 'Common Mercedes AC Problems',
    category: 'AC Repair',
    excerpt: 'Experiencing warm air in your Mercedes? Here are the most common AC issues and how our experts fix them.',
    content: 'Mercedes AC systems are complex and require specialized knowledge...',
    image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=3083&auto=format&fit=crop',
    date: 'Sep 28, 2023',
    author: 'Amit Desai',
    readTime: '4 min read',
  },
  {
    id: 'paint-protection-film-vs-ceramic-coating',
    title: 'Paint Protection Film vs Ceramic Coating',
    category: 'Paint Protection Film',
    excerpt: 'Confused between PPF and Ceramic Coating? We break down the differences and help you choose the right protection.',
    content: 'While both protect your car, they serve different primary purposes...',
    image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=2940&auto=format&fit=crop',
    date: 'Sep 20, 2023',
    author: 'Automen Editorial Team',
    readTime: '7 min read',
  },
  {
    id: 'when-your-audi-needs-engine-inspection',
    title: 'When Your Audi Needs Engine Inspection',
    category: 'Audi Service',
    excerpt: 'Learn about the crucial engine milestones for your Audi and how timely inspections save you money.',
    content: 'Audi engines are precision instruments that require timely fluid changes...',
    image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0b16?q=80&w=2940&auto=format&fit=crop',
    date: 'Sep 15, 2023',
    author: 'Vikram Singh',
    readTime: '5 min read',
  },
];
