import React from 'react';
import { motion } from 'framer-motion';

const TimelineItem = ({ year, title, description, index }) => (
  <motion.div 
    initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.6, delay: 0.2 }}
    className="flex flex-col md:flex-row gap-8 items-center w-full"
  >
    <div className={`w-full md:w-1/2 flex ${index % 2 === 0 ? 'md:justify-end' : 'md:justify-start md:order-2'}`}>
      <div className="glass p-8 relative group hover:border-premium-gold/50 transition-colors duration-300 w-full max-w-md">
        <span className="text-premium-gold font-playfair text-3xl mb-2 block">{year}</span>
        <h4 className="text-white font-inter text-xl mb-3 font-semibold">{title}</h4>
        <p className="text-gray-400 font-inter leading-relaxed">{description}</p>
        
        {/* Connector Dot */}
        <div className={`hidden md:block absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-premium-gold shadow-[0_0_15px_rgba(197,160,89,0.5)] 
          ${index % 2 === 0 ? '-right-[2.6rem]' : '-left-[2.6rem]'}`} />
      </div>
    </div>
    
    {/* Center Line Spacer */}
    <div className="hidden md:flex w-8 justify-center items-center">
    </div>
  </motion.div>
);

const About = () => {
  const experiences = [
    { year: '2015', title: 'The Beginning', description: 'Started the journey with a vintage film camera, finding beauty in local street photography and intimate portraits.' },
    { year: '2018', title: 'First Studio', description: 'Opened the first Machi Studio in downtown, focusing on high-end styled shoots and editorial fashion.' },
    { year: '2021', title: 'Award Winning', description: 'Recognized globally for cinematic wedding photography, blending documentary style with fine art.' },
    { year: '2024', title: 'Global Reach', description: 'Expanded services internationally, capturing destination weddings and global campaigns for luxury brands.' },
  ];

  return (
    <div className="w-full bg-premium-black pt-20">
      
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-t from-premium-black via-premium-black/60 to-transparent z-10"></div>
          <img 
            src="https://images.unsplash.com/photo-1554046920-90dcac824bd0?q=80&w=2070&auto=format&fit=crop" 
            alt="Photographer at work" 
            className="w-full h-full object-cover grayscale opacity-50"
          />
        </div>
        
        <div className="relative z-20 text-center px-4 max-w-4xl mx-auto">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-premium-gold font-inter text-sm tracking-widest uppercase mb-4 block"
          >
            The Visionary
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-5xl md:text-7xl text-premium-cream font-playfair"
          >
            Behind the Lens
          </motion.h1>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:w-1/2"
            >
              <div className="relative p-4 glass-dark">
                <img 
                  src="https://images.unsplash.com/photo-1542038784456-1ea8e935640e?q=80&w=2070&auto=format&fit=crop" 
                  alt="Machi - Lead Photographer" 
                  className="w-full h-auto object-cover grayscale hover:grayscale-0 transition-all duration-700" 
                />
                <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-premium-gold/10 backdrop-blur-sm border border-premium-gold/30 rounded-full flex items-center justify-center -z-10 animate-pulse"></div>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:w-1/2 space-y-8"
            >
              <h2 className="text-3xl md:text-5xl font-playfair text-premium-cream leading-tight">
                "Light is my medium,<br/> <span className="text-premium-gold italic">emotion is my canvas."</span>
              </h2>
              
              <div className="space-y-6 text-gray-400 font-inter text-lg leading-relaxed">
                <p>
                  As the founder and lead visionary behind Machi Studio, my approach to photography is rooted in cinematic storytelling. I believe that every individual, every couple, and every event holds a unique narrative waiting to be told through the delicate interplay of light and shadow.
                </p>
                <p>
                  With over a decade of experience spanning editorial, portraiture, and high-end wedding photography, my signature style blends the candid rawness of photojournalism with the polished elegance of fine art.
                </p>
                <p>
                  I don't just want to show you how a moment looked; I want to show you exactly how it felt.
                </p>
              </div>
              
              <div className="pt-6 border-t border-white/10 flex items-center gap-6">
                 <div>
                   <span className="block text-3xl font-playfair text-premium-gold mb-1">10+</span>
                   <span className="text-xs font-inter uppercase tracking-widest text-gray-400">Years Exp.</span>
                 </div>
                 <div className="w-[1px] h-12 bg-white/10"></div>
                 <div>
                   <span className="block text-3xl font-playfair text-premium-gold mb-1">250+</span>
                   <span className="text-xs font-inter uppercase tracking-widest text-gray-400">Weddings</span>
                 </div>
                 <div className="w-[1px] h-12 bg-white/10"></div>
                 <div>
                   <span className="block text-3xl font-playfair text-premium-gold mb-1">15</span>
                   <span className="text-xs font-inter uppercase tracking-widest text-gray-400">Awards</span>
                 </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-24 bg-premium-charcoal relative overflow-hidden">
        <div className="text-center mb-20 relative z-10 px-4">
          <span className="text-premium-gold font-inter text-sm tracking-widest uppercase mb-4 block">The Journey</span>
          <h2 className="text-4xl md:text-5xl font-playfair text-premium-cream">Evolution of Craft</h2>
        </div>
        
        <div className="max-w-5xl mx-auto px-4 relative">
          {/* Vertical Center Line */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-premium-gold/30 to-transparent -translate-x-1/2"></div>
          
          <div className="space-y-16">
            {experiences.map((exp, idx) => (
              <TimelineItem key={idx} index={idx} {...exp} />
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};

export default About;
