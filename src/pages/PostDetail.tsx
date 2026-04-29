import { useParams, Link, Navigate } from 'react-router-dom';
import { posts } from '../data/posts';
import { SEO } from '../components/SEO';
import { AdPlaceholder } from '../components/AdPlaceholder';
import { Calendar, User, Clock, Share2, Facebook, Twitter, Link as LinkIcon, ArrowLeft } from 'lucide-react';

export default function PostDetail() {
  const { slug } = useParams();
  const post = posts.find(p => p.slug === slug);

  if (!post || post.status === 'draft') {
    return <Navigate to="/blog" replace />;
  }

  const relatedPosts = posts
    .filter(p => p.category === post.category && p.slug !== post.slug && p.status === 'public')
    .slice(0, 3);

  return (
    <article className="max-w-4xl mx-auto">
      <SEO title={post.title} description={post.description} image={post.image} type="article" />
      
      <div className="mb-8">
        <Link to="/blog" className="inline-flex items-center gap-2 text-neutral-500 hover:text-neutral-900 font-bold text-sm mb-6 transition-colors">
          <ArrowLeft size={16} /> Back to Blog
        </Link>
        <div className="flex items-center gap-3 mb-4">
          <span className="px-3 py-1 bg-blue-50 text-blue-600 text-xs font-black uppercase tracking-widest rounded-full">
            {post.category}
          </span>
        </div>
        <h1 className="text-4xl md:text-6xl font-black tracking-tighter leading-tight mb-8">
          {post.title}
        </h1>
        
        <div className="flex flex-wrap items-center gap-6 py-8 border-y border-neutral-100">
          <div className="flex items-center gap-3">
            <img src={post.author.avatar} alt={post.author.name} className="w-10 h-10 rounded-full" />
            <div>
              <p className="text-sm font-bold leading-none mb-1">{post.author.name}</p>
              <p className="text-xs text-neutral-400 font-medium">Author</p>
            </div>
          </div>
          <div className="flex items-center gap-4 text-neutral-400 text-sm font-medium">
            <span className="flex items-center gap-1.5"><Calendar size={14} /> {post.date}</span>
            <span className="flex items-center gap-1.5"><Clock size={14} /> 6 min read</span>
          </div>
          <div className="flex-1" />
          <div className="flex items-center gap-2">
            <button className="p-2.5 rounded-full bg-neutral-50 text-neutral-500 hover:bg-neutral-900 hover:text-white transition-all">
              <Twitter size={18} />
            </button>
            <button className="p-2.5 rounded-full bg-neutral-50 text-neutral-500 hover:bg-neutral-900 hover:text-white transition-all">
              <Facebook size={18} />
            </button>
            <button className="p-2.5 rounded-full bg-neutral-50 text-neutral-500 hover:bg-neutral-900 hover:text-white transition-all">
              <LinkIcon size={18} />
            </button>
          </div>
        </div>
      </div>

      <div className="mb-12 rounded-3xl overflow-hidden aspect-[21/9]">
        <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-8">
          <div className="prose prose-neutral max-w-none prose-headings:font-black prose-headings:tracking-tighter prose-p:text-lg prose-p:leading-relaxed prose-p:text-neutral-600">
            <p className="text-xl font-medium text-neutral-900 mb-8 italic border-l-4 border-blue-600 pl-6 py-2">
              {post.description}
            </p>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed ut purus eget nunc ut dignissim. 
              Vivamus elementum semper nisi. Aenean vulputate eleifend tellus. Aenean leo ligula, porttitor eu, 
              consequat vitae, eleifend ac, enim.
            </p>
            <h2 className="text-3xl mt-12 mb-6">Breaking into Reality</h2>
            <p>
              Aliquam lorem ante, dapibus in, viverra quis, feugiat a, tellus. Phasellus viverra nulla ut metus varius 
              laoreet. Quisque rutrum. Aenean imperdiet. Etiam ultricies nisi vel augue. Curabitur ullamcorper 
              ultricies nisi. Nam eget dui. Etiam rhoncus.
            </p>
            <AdPlaceholder />
            <p>
              Maecenas tempus, tellus eget condimentum rhoncus, sem quam semper libero, sit amet adipiscing sem neque 
              sed ipsum. Nam quam nunc, blandit vel, luctus pulvinar, hendrerit id, lorem. Maecenas nec odio et ante 
              tincidunt tempus. Donec vitae sapien ut libero venenatis faucibus. Nullam quis ante.
            </p>
            <blockquote className="my-12 px-8 py-4 bg-neutral-50 rounded-2xl border-l-8 border-neutral-900 font-serif italic text-2xl">
              "Minimalism is not lack of something. It's simply the perfect amount of something."
            </blockquote>
            <p>
              Etiam sit amet orci eget eros faucibus tincidunt. Duis leo. Sed fringilla mauris sit amet nibh. Donec 
              sodales sagittis magna. Sed consequat, leo eget bibendum sodales, augue velit cursus nunc, quis gravida 
              magna mi a libero. Fusce vulputate eleifend sapien.
            </p>
          </div>

          <div className="mt-16 pt-8 border-t border-neutral-100">
            <div className="flex items-center justify-between gap-4">
              <h4 className="font-bold uppercase tracking-widest text-xs text-neutral-400">Share this article</h4>
              <div className="flex items-center gap-2">
                <button className="flex items-center gap-2 px-4 py-2 bg-neutral-900 text-white rounded-full text-sm font-bold">
                  <Twitter size={14} /> Tweet
                </button>
                <button className="flex items-center gap-2 px-4 py-2 bg-[#1877F2] text-white rounded-full text-sm font-bold">
                  <Facebook size={14} /> Share
                </button>
              </div>
            </div>
          </div>
        </div>

        <aside className="lg:col-span-4 space-y-12">
          <div className="sticky top-24">
            <AdPlaceholder size="sidebar" className="mb-12" />
            
            <h4 className="font-bold text-lg mb-6">Related Posts</h4>
            <div className="space-y-6">
              {relatedPosts.map(p => (
                <Link key={p.id} to={`/blog/${p.slug}`} className="group block">
                  <div className="flex gap-4">
                    <img src={p.image} className="w-20 h-20 rounded-lg object-cover" />
                    <div>
                      <h5 className="font-bold text-sm leading-snug group-hover:text-blue-600 transition-colors line-clamp-2">
                        {p.title}
                      </h5>
                      <span className="text-[10px] uppercase tracking-widest text-neutral-400 font-black">{p.date}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </article>
  );
}
