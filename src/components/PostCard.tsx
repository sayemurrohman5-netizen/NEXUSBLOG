import { Link } from 'react-router-dom';
import { Post } from '../data/posts';
import { motion } from 'motion/react';
import React from 'react';

interface PostCardProps {
  post: Post;
  variant?: 'grid' | 'featured' | 'list';
}

export const PostCard = ({ post, variant = 'grid' }: PostCardProps) => {
  if (variant === 'featured') {
    return (
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="group relative overflow-hidden rounded-2xl bg-neutral-900 aspect-[16/9] md:aspect-[21/9]"
      >
        <img 
          src={post.image} 
          alt={post.title} 
          className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        <div className="absolute bottom-0 left-0 p-6 md:p-12 w-full max-w-3xl">
          <Link 
            to={`/category/${post.category?.toLowerCase()}`}
            className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-white text-xs font-semibold mb-4 hover:bg-white/30 transition-colors"
          >
            {post.category}
          </Link>
          <Link to={`/blog/${post.slug}`}>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 line-clamp-2 leading-tight">
              {post.title}
            </h2>
          </Link>
          <p className="text-white/80 text-base md:text-lg mb-6 line-clamp-2 max-w-2xl">
            {post.description}
          </p>
          <div className="flex items-center gap-3">
            <img src={post.author.avatar} alt={post.author.name} className="w-8 h-8 rounded-full" />
            <span className="text-white/90 text-sm font-medium">{post.author.name}</span>
            <span className="text-white/60 text-sm">•</span>
            <span className="text-white/60 text-sm">{post.date}</span>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="flex flex-col group"
    >
      <Link to={`/blog/${post.slug}`} className="mb-4 block overflow-hidden rounded-xl aspect-[4/3]">
        <img 
          src={post.image} 
          alt={post.title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </Link>
      <div className="flex items-center gap-2 mb-2">
        <Link 
          to={`/category/${post.category?.toLowerCase()}`}
          className="text-xs font-bold uppercase tracking-wider text-neutral-500 hover:text-neutral-900 transition-colors"
        >
          {post.category}
        </Link>
        <span className="text-neutral-300">•</span>
        <span className="text-xs text-neutral-400 font-medium">{post.date}</span>
      </div>
      <Link to={`/blog/${post.slug}`} className="group-hover:text-blue-600 transition-colors">
        <h3 className="text-xl font-bold leading-snug mb-2 line-clamp-2">
          {post.title}
        </h3>
      </Link>
      <p className="text-neutral-600 text-sm line-clamp-2 leading-relaxed">
        {post.description}
      </p>
    </motion.div>
  );
};
