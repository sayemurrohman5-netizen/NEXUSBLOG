import { posts } from '../data/posts';
import { PostCard } from '../components/PostCard';
import { AdPlaceholder } from '../components/AdPlaceholder';
import { SEO } from '../components/SEO';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  const publicPosts = posts.filter(p => p.status === 'public');
  const featuredPost = publicPosts[0];
  const latestPosts = publicPosts.slice(1, 4);
  const remainingPosts = publicPosts.slice(4, 10);

  return (
    <div className="space-y-16">
      <SEO />
      
      {/* Hero Featured Post */}
      <section>
        <PostCard post={featuredPost} variant="featured" />
      </section>

      {/* Latest Posts Grid */}
      <section>
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-black uppercase tracking-tighter">Latest Stories</h2>
          <Link to="/blog" className="flex items-center gap-2 text-sm font-bold text-blue-600 hover:text-blue-700">
            View All <ArrowRight size={16} />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {latestPosts.map(post => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </section>

      {/* Mid-page Ad */}
      <AdPlaceholder size="leaderboard" />

      {/* Categories & Secondary Grid */}
      <section className="grid grid-cols-1 lg:grid-cols-4 gap-12">
        <div className="lg:col-span-3">
          <h2 className="text-2xl font-black uppercase tracking-tighter mb-8">More from Nexus</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {remainingPosts.map(post => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        </div>

        {/* Sidebar */}
        <aside className="space-y-12">
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-neutral-400 mb-6 pb-2 border-b border-neutral-100">
              Popular Categories
            </h3>
            <div className="flex flex-wrap gap-2">
              {['Technology', 'Lifestyle', 'Travel', 'Productivity', 'Finance', 'Health'].map(cat => (
                <Link 
                  key={cat} 
                  to={`/category/${cat.toLowerCase()}`}
                  className="px-3 py-1.5 bg-neutral-50 rounded-lg text-sm font-medium hover:bg-black hover:text-white transition-all duration-300"
                >
                  {cat}
                </Link>
              ))}
            </div>
          </div>

          <AdPlaceholder size="sidebar" />

          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-neutral-400 mb-6 pb-2 border-b border-neutral-100">
              Newsletter
            </h3>
            <div className="bg-neutral-900 rounded-2xl p-6 text-white">
              <h4 className="text-lg font-bold mb-2">Weekly Insights</h4>
              <p className="text-white/60 text-sm mb-4">Get the best stories delivered directly to your inbox once a week.</p>
              <form className="space-y-3" onSubmit={e => e.preventDefault()}>
                <input 
                  type="email" 
                  placeholder="name@email.com" 
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-white/50"
                  required
                />
                <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 rounded-lg transition-colors text-sm">
                  Subscribe
                </button>
              </form>
            </div>
          </div>
        </aside>
      </section>
    </div>
  );
}
