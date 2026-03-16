import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';

const PhotoCard = ({ 
  src, 
  alt, 
  title, 
  category, 
  className, 
  onClick 
}) => {
  return (
    <motion.div 
      className={cn("group relative overflow-hidden cursor-pointer", className)}
      whileHover={{ scale: 0.98 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      onClick={onClick}
    >
      <div className="w-full h-full overflow-hidden">
        <motion.img 
          src={src} 
          alt={alt || title} 
          className="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-110"
          loading="lazy"
        />
      </div>
      
      {/* Dark Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-in-out"></div>
      
      {/* Content Overlay */}
      <div className="absolute bottom-0 left-0 p-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-in-out">
        {category && (
          <span className="text-premium-gold font-inter text-xs tracking-widest uppercase mb-2 block">
            {category}
          </span>
        )}
        {title && (
          <h3 className="text-white font-playfair text-2xl">
            {title}
          </h3>
        )}
      </div>
    </motion.div>
  );
};

export default PhotoCard;
