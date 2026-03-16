import React from 'react';
import { motion } from 'framer-motion';
import { Clock, Tag, ArrowRight } from 'lucide-react';

const blogPosts = [
  {
    id: 1,
    title: "10 Essential Tips for Perfect Wedding Photos",
    excerpt: "Discover how to prepare yourself and your venue to ensure your wedding photography exceeds your wildest expectations.",
    category: "Wedding Advice",
    date: "Oct 15, 2026",
    image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=2070&auto=format&fit=crop",
    readTime: "5 min read"
  },
  {
    id: 2,
    title: "The Golden Hour: Why Timing is Everything",
    excerpt: "Learn why photographers are obsessed with the golden hour and how to schedule your portrait session around it.",
    category: "Photography Tips",
    date: "Sep 28, 2026",
    image: "https://images.unsplash.com/photo-1532712938310-34cb3982ef74?q=80&w=2070&auto=format&fit=crop",
    readTime: "4 min read"
  },
  {
    id: 3,
    title: "Studio vs. Lifestyle: Choosing Your Aesthetic",
    excerpt: "A comprehensive guide to help you decide between a controlled studio environment and a natural lifestyle photoshoot.",
    category: "Style Guide",
    date: "Aug 12, 2026",
    image: "https://images.unsplash.com/photo-1606800052052-a08af7148866?q=80&w=2070&auto=format&fit=crop",
    readTime: "6 min read"
  },
  {
    id: 4,
    title: "How to Prepare for Your Engagement Session",
    excerpt: "From outfit coordination to location scouting, everything you need to know before your pre-wedding shoot.",
    category: "Pre-Wedding",
    date: "Jul 05, 2026",
    image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=2069&auto=format&fit=crop",
    readTime: "7 min read"
  }
];

const BlogCard = ({ post, index }) => {
  return (
    <motion.article 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group glass flex flex-col h-full overflow-hidden hover:border-premium-gold/30 transition-colors duration-300"
    >
      <div className="relative h-64 overflow-hidden">
        <img 
          src={post.image} 
          alt={post.title} 
          className="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-105"
        />
        <div className="absolute top-4 left-4 bg-premium-black/80 backdrop-blur-md px-3 py-1 font-inter text-xs tracking-widest uppercase text-premium-gold rounded-sm border border-white/5">
          {post.category}
        </div>
      </div>
      
      <div className="p-8 flex flex-col flex-grow">
        <div className="flex items-center gap-4 text-xs font-inter text-gray-400 mb-4 uppercase tracking-wider">
          <span className="flex items-center gap-1"><Clock size={14} /> {post.date}</span>
          <span className="w-1 h-1 rounded-full bg-white/20"></span>
          <span>{post.readTime}</span>
        </div>
        
        <h3 className="text-2xl font-playfair text-premium-cream mb-4 group-hover:text-premium-gold transition-colors duration-300">
          {post.title}
        </h3>
        
        <p className="text-gray-400 font-inter leading-relaxed mb-6 flex-grow">
          {post.excerpt}
        </p>
        
        <button className="flex items-center gap-2 text-premium-cream font-inter uppercase tracking-widest text-sm w-fit mt-auto border-b border-transparent group-hover:border-premium-gold transition-all duration-300 pb-1">
          Read Article <ArrowRight size={16} className="text-premium-gold group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </motion.article>
  );
};

const Blog = () => {
  return (
    <div className="w-full bg-premium-black pt-28 pb-32 min-h-screen">
      
      {/* Header */}
      <div className="text-center px-4 max-w-4xl mx-auto mb-20">
        <motion.span 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-premium-gold font-inter text-sm tracking-widest uppercase mb-4 block"
        >
          Journal & Insights
        </motion.span>
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl md:text-6xl text-premium-cream font-playfair mb-6"
        >
          Stories from the Field
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-gray-400 font-inter max-w-2xl mx-auto leading-relaxed"
        >
          Tips, inspiration, and behind-the-scenes looks into our process. Everything you need to know about professional photography.
        </motion.p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {blogPosts.map((post, idx) => (
            <BlogCard key={post.id} post={post} index={idx} />
          ))}
        </div>
        
        <div className="mt-20 text-center flex justify-center">
            <button className="px-8 py-4 border border-white/20 text-white font-inter text-sm uppercase tracking-widest hover:border-premium-gold hover:text-premium-gold transition-all duration-300 rounded-sm">
                Load More Articles
            </button>
        </div>
      </div>

    </div>
  );
};

export default Blog;
