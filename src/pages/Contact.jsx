import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, MessageSquare, Instagram, Facebook, Twitter } from 'lucide-react';
import Button from '../components/ui/Button';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Form submission logic would go here
    console.log('Form submitted:', formData);
    alert('Thank you for your message. We will get back to you shortly.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="w-full bg-premium-black pt-28 pb-32 min-h-screen">
      
      {/* Header */}
      <div className="text-center px-4 max-w-4xl mx-auto mb-20">
        <motion.span 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-premium-gold font-inter text-sm tracking-widest uppercase mb-4 block"
        >
          Get In Touch
        </motion.span>
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl md:text-6xl text-premium-cream font-playfair mb-6"
        >
          Contact <span className="text-premium-gold italic">Studio</span>
        </motion.h1>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Contact Information */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-12"
          >
            <div>
              <h3 className="text-3xl font-playfair text-premium-cream mb-6">Let's Create Something Beautiful.</h3>
              <p className="text-gray-400 font-inter leading-relaxed max-w-md">
                Whether you have a specific project in mind or just want to chat about possibilities, we're here to listen and bring your vision to life.
              </p>
            </div>

            <div className="space-y-8 font-inter">
              <div className="flex items-start gap-4">
                <MapPin className="text-premium-gold mt-1 flex-shrink-0" size={24} />
                <div>
                  <h4 className="text-white text-sm uppercase tracking-widest mb-1">Visit Us</h4>
                  <p className="text-gray-400">123 Studio Lane, Creative District<br/>New York, NY 10001</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <Mail className="text-premium-gold mt-1 flex-shrink-0" size={24} />
                <div>
                  <h4 className="text-white text-sm uppercase tracking-widest mb-1">Email Us</h4>
                  <a href="mailto:hello@machistudio.com" className="text-gray-400 hover:text-premium-gold transition-colors">hello@machistudio.com</a>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <Phone className="text-premium-gold mt-1 flex-shrink-0" size={24} />
                <div>
                  <h4 className="text-white text-sm uppercase tracking-widest mb-1">Call Us</h4>
                  <a href="tel:+15551234567" className="text-gray-400 hover:text-premium-gold transition-colors">+1 (555) 123-4567</a>
                </div>
              </div>
            </div>

            <div className="pt-8 border-t border-white/10 flex items-center gap-6">
              <a href="https://wa.me/15551234567" target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 bg-[#25D366] text-white px-6 py-3 rounded-sm font-inter text-sm tracking-wide hover:bg-[#1ebe5d] transition-colors">
                <MessageSquare size={18} /> WhatsApp
              </a>
              <div className="flex gap-4">
                <a href="#" className="text-gray-400 hover:text-premium-gold transition-colors p-2"><Instagram size={20} /></a>
                <a href="#" className="text-gray-400 hover:text-premium-gold transition-colors p-2"><Facebook size={20} /></a>
                <a href="#" className="text-gray-400 hover:text-premium-gold transition-colors p-2"><Twitter size={20} /></a>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <form onSubmit={handleSubmit} className="glass p-8 md:p-10 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-inter uppercase tracking-widest text-premium-gold">Name</label>
                  <input 
                    type="text" 
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required 
                    className="w-full bg-black/40 border border-white/10 focus:border-premium-gold focus:ring-1 focus:ring-premium-gold rounded-sm px-4 py-3 text-white outline-none transition-colors font-inter"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-inter uppercase tracking-widest text-premium-gold">Email</label>
                  <input 
                    type="email" 
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required 
                    className="w-full bg-black/40 border border-white/10 focus:border-premium-gold focus:ring-1 focus:ring-premium-gold rounded-sm px-4 py-3 text-white outline-none transition-colors font-inter"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-inter uppercase tracking-widest text-premium-gold">Subject</label>
                <input 
                  type="text" 
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required 
                  className="w-full bg-black/40 border border-white/10 focus:border-premium-gold focus:ring-1 focus:ring-premium-gold rounded-sm px-4 py-3 text-white outline-none transition-colors font-inter"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-inter uppercase tracking-widest text-premium-gold">Message</label>
                <textarea 
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required 
                  rows="5"
                  className="w-full bg-black/40 border border-white/10 focus:border-premium-gold focus:ring-1 focus:ring-premium-gold rounded-sm px-4 py-3 text-white outline-none transition-colors font-inter resize-none"
                ></textarea>
              </div>

              <Button type="submit" variant="primary" size="lg" className="w-full">
                Send Message
              </Button>
            </form>
          </motion.div>

        </div>

        {/* Embedded Map */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-24 h-96 w-full rounded-sm overflow-hidden border border-white/10 grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-700"
        >
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.25280016626!2d-74.11976296319854!3d40.69766374853039!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2s!4v1709496614131!5m2!1sen!2s" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen="" 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="Studio Location"
          ></iframe>
        </motion.div>

      </div>
    </div>
  );
};

export default Contact;
