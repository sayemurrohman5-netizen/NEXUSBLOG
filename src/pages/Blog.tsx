import { useState, useMemo } from 'react';
import { posts } from '../data/posts';
import { PostCard } from '../components/PostCard';
import { SEO } from '../components/SEO';
import { Search, Filter } from 'lucide-react';

export default function Blog() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  
  const publicPosts = posts.filter(p => p.status === 'public');
  const categories = ['All', ...new Set(publicPosts.map(p => p.category))];

  const filteredPosts = useMemo(() => {
    return publicPosts.filter(post => {
      const matchesSearch = post.title.toLowerCase().includes(search.toLowerCase()) || 
                          post.description.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = category === 'All' || post.category === category;
      return matchesSearch && matchesCategory;
    });
  }, [search, category, publicPosts]);

  return (
    <div className="space-y-12">
      <SEO title="Our Blog - NexusBlog" description="Browse our full collection of articles across technology, lifestyle, and more." />
      
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <h1 className="text-4xl md:text-5xl font-black tracking-tighter uppercase">The Newsroom</h1>
        <p className="text-neutral-500 text-lg">Thinking, exploring, and sharing perspectives on the modern world.</p>
      </div>

      {/* Search & Filter Bar */}
      <div className="flex flex-col md:flex-row gap-4 border-y border-neutral-100 py-6">
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400" size={18} />
          <input 
            type="text" 
            placeholder="Search articles..."
            className="w-full pl-12 pr-4 py-3 bg-neutral-50 rounded-xl border border-neutral-200 focus:outline-none focus:border-neutral-900 transition-colors"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
          <Filter size={18} className="text-neutral-400 hidden md:block" />
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-bold transition-all whitespace-nowrap ${
                category === cat 
                  ? 'bg-neutral-900 text-white' 
                  : 'bg-neutral-100 text-neutral-500 hover:bg-neutral-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      {filteredPosts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {filteredPosts.map(post => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      ) : (
        <div className="py-20 text-center">
          <h3 className="text-xl font-bold text-neutral-400">No articles found matching your criteria.</h3>
          <button 
            onClick={() => { setSearch(''); setCategory('All'); }}
            className="mt-4 text-blue-600 font-bold hover:underline"
          >
            Clear all filters
          </button>
        </div>
      )}

      {/* Simple Pagination Placeholder */}
      <div className="flex justify-center pt-12 border-t border-neutral-100">
        <div className="flex gap-2">
          {[1, 2, 3].map(n => (
            <button 
              key={n}
              className={`w-10 h-10 rounded-lg font-bold flex items-center justify-center ${n === 1 ? 'bg-neutral-900 text-white' : 'hover:bg-neutral-100'}`}
            >
              {n}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
