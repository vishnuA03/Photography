import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../components/ui/Button';
import PhotoCard from '../components/ui/PhotoCard';
import { cn } from '../utils/cn';
import { X } from 'lucide-react';

const categories = ['All', 'Wedding', 'Pre-Wedding', 'Portrait', 'Events', 'Fashion'];

const portfolioData = [
  { id: 1, src: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=2070&auto=format&fit=crop', category: 'Wedding', title: 'The Vows' },
  { id: 2, src: 'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?q=80&w=2070&auto=format&fit=crop', category: 'Pre-Wedding', title: 'Sunset Romance' },
  { id: 3, src: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?q=80&w=2070&auto=format&fit=crop', category: 'Portrait', title: 'Corporate Glam' },
  { id: 4, src: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=2069&auto=format&fit=crop', category: 'Events', title: 'Grand Gala' },
  { id: 5, src: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1962&auto=format&fit=crop', category: 'Fashion', title: 'Editorial Chic' },
  { id: 6, src: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2070&auto=format&fit=crop', category: 'Wedding', title: 'Golden Hour' },
  { id: 7, src: 'https://images.unsplash.com/photo-1505934333218-8fe21ff8ce2e?q=80&w=2070&auto=format&fit=crop', category: 'Pre-Wedding', title: 'Urban Love' },
  { id: 8, src: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1964&auto=format&fit=crop', category: 'Portrait', title: 'Natural Light' },
  { id: 9, src: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=2070&auto=format&fit=crop', category: 'Fashion', title: 'Summer Collection' },
];

const Portfolio = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedImage, setSelectedImage] = useState(null);

  const filteredData = activeCategory === 'All' 
    ? portfolioData 
    : portfolioData.filter(item => item.category === activeCategory);

  return (
    <div className="w-full bg-premium-black pt-28 min-h-screen">
      
      {/* Header */}
      <div className="text-center px-4 max-w-4xl mx-auto mb-16">
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl md:text-7xl text-premium-cream font-playfair mb-6"
        >
          Curated Gallery
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-gray-400 font-inter max-w-2xl mx-auto leading-relaxed"
        >
          Explore a selection of our finest work. Filter by category to see how we capture specific moments and styles.
        </motion.p>
      </div>

      {/* Categories Filter */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-4 border-b border-white/10 pb-6"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "font-inter text-sm tracking-widest uppercase px-4 py-2 transition-all duration-300",
                activeCategory === cat 
                  ? "text-premium-black bg-premium-gold" 
                  : "text-gray-400 hover:text-premium-cream hover:bg-white/5"
              )}
            >
              {cat}
            </button>
          ))}
        </motion.div>
      </div>

      {/* Masonry Grid Gallery */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pb-32">
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[300px]"
        >
          <AnimatePresence>
            {filteredData.map((img, idx) => (
              <motion.div
                key={img.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className={cn(
                  "w-full h-full",
                  idx % 4 === 0 || idx % 7 === 0 ? "sm:row-span-2" : "row-span-1" // Creates Masonry-like dynamic sizing
                )}
              >
                <PhotoCard 
                  src={img.src} 
                  title={img.title}
                  category={img.category}
                  onClick={() => setSelectedImage(img)}
                  className="w-full h-full rounded-sm"
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4 backdrop-blur-sm"
            onClick={() => setSelectedImage(null)}
          >
            {/* Close Button */}
            <button 
              className="absolute top-8 right-8 text-white/50 hover:text-premium-gold transition-colors duration-300 z-[110]"
              onClick={(e) => { e.stopPropagation(); setSelectedImage(null); }}
            >
              <X size={40} strokeWidth={1} />
            </button>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative max-w-6xl max-h-[90vh] w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <img 
                src={selectedImage.src} 
                alt={selectedImage.title} 
                className="w-full h-auto max-h-[85vh] object-contain mx-auto shadow-2xl"
              />
              <div className="absolute -bottom-12 left-0 right-0 text-center">
                <span className="text-premium-gold font-inter text-xs tracking-widest uppercase mr-4">{selectedImage.category}</span>
                <span className="text-white font-playfair text-xl">{selectedImage.title}</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default Portfolio;
