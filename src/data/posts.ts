export interface Post {
  id: string;
  title: string;
  description: string;
  content: string;
  image: string;
  category: string;
  author: {
    name: string;
    avatar: string;
  };
  date: string;
  status: 'public' | 'draft';
  slug: string;
}

export const posts: Post[] = [
  {
    id: '1',
    title: 'The Future of Web Development in 2025',
    description: 'Exploring the latest trends in React, Server Components, and AI-driven development.',
    content: 'Full content for the future of web development...',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800',
    category: 'Technology',
    author: { name: 'Alex Rivera', avatar: 'https://i.pravatar.cc/150?u=alex' },
    date: '2025-04-15',
    status: 'public',
    slug: 'future-of-web-dev'
  },
  {
    id: '2',
    title: 'Minimalist Living: A Guide to Less',
    description: 'How reducing your physical clutter can lead to a more focused and peaceful life.',
    content: 'Content about minimalism...',
    image: 'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&q=80&w=800',
    category: 'Lifestyle',
    author: { name: 'Sarah Chen', avatar: 'https://i.pravatar.cc/150?u=sarah' },
    date: '2025-04-12',
    status: 'public',
    slug: 'minimalist-living'
  },
  {
    id: '3',
    title: 'Top 10 Hidden Gem Destinations in Europe',
    description: 'Skip the crowds at Paris and Rome for these breathtaking European secrets.',
    content: 'Travel guide content...',
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&q=80&w=800',
    category: 'Travel',
    author: { name: 'Marco Silva', avatar: 'https://i.pravatar.cc/150?u=marco' },
    date: '2025-04-10',
    status: 'public',
    slug: 'hidden-gems-europe'
  },
  {
    id: '4',
    title: 'Mastering Morning Routines for Productivity',
    description: 'The science behind why the first 90 minutes of your day define your success.',
    content: 'Productivity tips...',
    image: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&q=80&w=800',
    category: 'Productivity',
    author: { name: 'Emma Watson', avatar: 'https://i.pravatar.cc/150?u=emma' },
    date: '2025-04-08',
    status: 'public',
    slug: 'morning-routines'
  },
  {
    id: '5',
    title: 'The Rise of Sustainable Fashion',
    description: 'Why conscious consumerism is the next big shift in the global textile industry.',
    content: 'Sustainability content...',
    image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&q=80&w=800',
    category: 'Fashion',
    author: { name: 'Julianne Moore', avatar: 'https://i.pravatar.cc/150?u=julian' },
    date: '2025-04-05',
    status: 'public',
    slug: 'sustainable-fashion'
  },
  {
    id: '6',
    title: 'Understanding Modern Financial Markets',
    description: 'A beginner\'s guide to index funds, ETFs, and long-term wealth building.',
    content: 'Finance content...',
    image: 'https://images.unsplash.com/photo-1611974717483-582807ca157a?auto=format&fit=crop&q=80&w=800',
    category: 'Finance',
    author: { name: 'David Miller', avatar: 'https://i.pravatar.cc/150?u=david' },
    date: '2025-04-01',
    status: 'public',
    slug: 'modern-financial-markets'
  },
  {
    id: '7',
    title: 'Healthy Meal Prep for Busy Professionals',
    description: 'Save 10 hours a week with these simple, nutritious meal prepping strategies.',
    content: 'Healthy eating content...',
    image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&q=80&w=800',
    category: 'Health',
    author: { name: 'Sarah Chen', avatar: 'https://i.pravatar.cc/150?u=sarah' },
    date: '2025-03-28',
    status: 'public',
    slug: 'healthy-meal-prep'
  },
  {
    id: '8',
    title: 'The Psychological Benefits of Gardening',
    description: 'How getting your hands dirty can significantly improve mental health and clarity.',
    content: 'Garden content...',
    image: 'https://images.unsplash.com/photo-1416870213180-21392cf7067d?auto=format&fit=crop&q=80&w=800',
    category: 'Lifestyle',
    author: { name: 'Emma Watson', avatar: 'https://i.pravatar.cc/150?u=emma' },
    date: '2025-03-25',
    status: 'public',
    slug: 'benefits-of-gardening'
  },
  {
    id: '9',
    title: 'AI and the Creative Revolution',
    description: 'Is generative AI a threat or a tool for modern artists and designers?',
    content: 'AI art content...',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800',
    category: 'Technology',
    author: { name: 'Alex Rivera', avatar: 'https://i.pravatar.cc/150?u=alex' },
    date: '2025-03-22',
    status: 'public',
    slug: 'ai-creative-revolution'
  },
  {
    id: '10',
    title: 'Exploring the Coffee Culture of Japan',
    description: 'Beyond tea ceremonies: Japan\'s incredible obsession with high-end specialty coffee.',
    content: 'Coffee content...',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=800',
    category: 'Travel',
    author: { name: 'Marco Silva', avatar: 'https://i.pravatar.cc/150?u=marco' },
    date: '2025-03-20',
    status: 'public',
    slug: 'japan-coffee-culture'
  },
  // Drafts
  {
    id: '11',
    title: 'Cryptocurrency Regulation in 2026',
    description: 'A deep dive into upcoming global policies affecting digital assets.',
    content: 'Draft content...',
    image: 'https://images.unsplash.com/photo-1621761191319-c6fb62004040?auto=format&fit=crop&q=80&w=800',
    category: 'Finance',
    author: { name: 'David Miller', avatar: 'https://i.pravatar.cc/150?u=david' },
    date: '2025-05-10',
    status: 'draft',
    slug: 'crypto-regulation-2026'
  },
  {
    id: '12',
    title: 'The Art of Slow Living',
    description: 'Mindfulness practices for an increasingly fast-paced world.',
    content: 'Draft content...',
    image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=800',
    category: 'Lifestyle',
    author: { name: 'Sarah Chen', avatar: 'https://i.pravatar.cc/150?u=sarah' },
    date: '2025-05-15',
    status: 'draft',
    slug: 'art-of-slow-living'
  },
  {
    id: '13',
    title: 'Essential Gear for Solo Backpackers',
    description: 'The lightweight kit every solo traveler needs for year-round adventures.',
    content: 'Draft content...',
    image: 'https://images.unsplash.com/photo-1501555088652-021faa106b9b?auto=format&fit=crop&q=80&w=800',
    category: 'Travel',
    author: { name: 'Marco Silva', avatar: 'https://i.pravatar.cc/150?u=marco' },
    date: '2025-05-20',
    status: 'draft',
    slug: 'solo-backpacker-gear'
  },
  {
    id: '14',
    title: 'Advanced Typescript Patterns',
    description: 'Generics, Conditional Types, and Type Guarding for library authors.',
    content: 'Draft content...',
    image: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?auto=format&fit=crop&q=80&w=800',
    category: 'Technology',
    author: { name: 'Alex Rivera', avatar: 'https://i.pravatar.cc/150?u=alex' },
    date: '2025-05-25',
    status: 'draft',
    slug: 'advanced-typescript-patterns'
  },
  {
    id: '15',
    title: 'The Landscape of Remote Work',
    description: 'How global employment is shifting in a post-pandemic era.',
    content: 'Draft content...',
    image: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&q=80&w=800',
    category: 'Productivity',
    author: { name: 'Emma Watson', avatar: 'https://i.pravatar.cc/150?u=emma' },
    date: '2025-06-01',
    status: 'draft',
    slug: 'landscape-remote-work'
  }
];
