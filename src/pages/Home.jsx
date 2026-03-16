import React from 'react';
import { motion } from 'framer-motion';
import Button from '../components/ui/Button';
import PhotoCard from '../components/ui/PhotoCard';
import { Camera, Heart, Users, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '../utils/cn';


const Home = () => {
  // Demo images - ideally passed from a CMS or external file
  const portfolioImages = [
    { id: 1, src: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=2069&auto=format&fit=crop', title: 'Elegant Wedlock', category: 'Wedding' },
    { id: 2, src: 'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?q=80&w=2070&auto=format&fit=crop', title: 'Summer Solstice', category: 'Couple' },
    { id: 3, src: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?q=80&w=2070&auto=format&fit=crop', title: 'Corporate Glam', category: 'Portrait' },
    { id: 4, src: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2070&auto=format&fit=crop', title: 'Golden Hour', category: 'Wedding' },
  ];

  const services = [
    { icon: <Heart className="w-10 h-10 text-premium-gold" />, title: 'Weddings', desc: 'Cinematic storytelling of your grandest life moments.' },
    { icon: <Camera className="w-10 h-10 text-premium-gold" />, title: 'Portraits', desc: 'Professional and stylized personal photography sessions.' },
    { icon: <Users className="w-10 h-10 text-premium-gold" />, title: 'Events', desc: 'Comprehensive coverage for corporate and private gatherings.' },
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Graphic/Image */}
        <div className="absolute inset-0 w-full h-full z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-premium-black z-10"></div>
          <img 
            src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=2070&auto=format&fit=crop" 
            alt="Cinematic Wedding Photography" 
            className="w-full h-full object-cover origin-center animate-image-pan"
          />
        </div>

        {/* Hero Content */}
        <div className="relative z-20 text-center px-4 max-w-5xl mx-auto mt-20">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-5xl md:text-7xl lg:text-8xl text-premium-cream mb-6 leading-tight font-playfair"
          >
            Capturing Moments <br/>
            <span className="text-premium-gold italic">That Last Forever</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="text-lg md:text-xl text-gray-300 mb-12 max-w-2xl mx-auto font-inter font-light"
          >
            Premium photography studio delivering highly curated, cinematic visual stories for weddings, portraits, and life's grandest events.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
            className="flex flex-col sm:flex-row justify-center gap-6"
          >
            <Link to="/portfolio">
              <Button variant="primary" size="lg">View Portfolio</Button>
            </Link>
            <Link to="/booking">
              <Button variant="outline" size="lg">Book a Shoot</Button>
            </Link>
          </motion.div>
        </div>
        
        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-3"
        >
          <span className="text-xs tracking-[0.2em] font-inter text-gray-400 uppercase rotate-90 mb-8">Scroll</span>
          <div className="w-[1px] h-16 bg-gradient-to-b from-premium-gold to-transparent"></div>
        </motion.div>
      </section>

      {/* Services Preview Section */}
      <section className="py-24 bg-premium-black relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-premium-gold font-inter text-sm tracking-widest uppercase mb-4 block">Our Expertise</span>
            <h2 className="text-4xl md:text-5xl font-playfair text-premium-cream">Bespoke Photography Services</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.2 }}
                className="glass p-10 flex flex-col items-center text-center group hover:-translate-y-2 transition-transform duration-300"
              >
                <div className="mb-6 bg-premium-black/50 p-4 rounded-full group-hover:bg-premium-gold/10 transition-colors duration-300">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-playfair text-white mb-4">{service.title}</h3>
                <p className="text-gray-400 font-inter leading-relaxed">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Gallery Section */}
      <section className="py-24 bg-premium-charcoal relative">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <span className="text-premium-gold font-inter text-sm tracking-widest uppercase mb-4 block">Portfolio</span>
              <h2 className="text-4xl md:text-5xl font-playfair text-premium-cream">Featured Masterpieces</h2>
            </div>
            <Link to="/portfolio" className="text-premium-gold border-b border-premium-gold pb-1 hover:text-white hover:border-white transition-colors duration-300 font-inter tracking-wider text-sm uppercase">
              View All Work
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 h-auto">
            {portfolioImages.map((img, idx) => (
              <div key={img.id} className={cn("h-80 lg:h-[450px]", idx === 0 || idx === 3 ? "lg:col-span-2" : "col-span-1")}>
                <PhotoCard 
                  src={img.src} 
                  title={img.title}
                  category={img.category}
                  className="w-full h-full rounded-sm"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Client Testimonials Slider Placeholder */}
      <section className="py-32 bg-premium-black relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 flex items-center justify-center">
          <span className="text-[20rem] font-playfair text-white font-bold leading-none select-none">"</span>
        </div>
        <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
          <div className="flex justify-center mb-8">
            {[1, 2, 3, 4, 5].map(star => <Star key={star} className="w-6 h-6 text-premium-gold fill-premium-gold mx-1" />)}
          </div>
          <p className="text-2xl md:text-4xl text-gray-300 font-playfair italic leading-relaxed mb-10">
            "Machi Studio didn't just take pictures; they captured the exact feeling of our wedding day. Every image feels like a piece of high-end cinema."
          </p>
          <span className="text-premium-gold font-inter font-medium tracking-widest uppercase block">
            Eleanor & James, New York
          </span>
        </div>
      </section>
    </div>
  );
};

export default Home;
