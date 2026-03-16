import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, Twitter, MapPin, Phone, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-premium-black pt-20 pb-10 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand */}
          <div className="space-y-6">
            <Link to="/" className="inline-block">
              <span className="font-playfair text-3xl font-bold text-premium-cream">
                MACHI<span className="text-premium-gold">.</span>
              </span>
            </Link>
            <p className="text-gray-400 font-inter text-sm leading-relaxed">
              Capturing moments that last forever. Premium photography studio specializing in weddings, portraits, and events.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-premium-cream font-playfair text-xl mb-6 tracking-wide">Quick Links</h4>
            <ul className="space-y-4 font-inter text-sm">
              <li>
                <Link to="/about" className="text-gray-400 hover:text-premium-gold transition-colors duration-300">About Us</Link>
              </li>
              <li>
                <Link to="/portfolio" className="text-gray-400 hover:text-premium-gold transition-colors duration-300">Portfolio</Link>
              </li>
              <li>
                <Link to="/booking" className="text-gray-400 hover:text-premium-gold transition-colors duration-300">Book a Shoot</Link>
              </li>
              <li>
                <Link to="/blog" className="text-gray-400 hover:text-premium-gold transition-colors duration-300">Blog</Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-premium-cream font-playfair text-xl mb-6 tracking-wide">Contact</h4>
            <ul className="space-y-4 font-inter text-sm text-gray-400">
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="text-premium-gold mt-1 flex-shrink-0" />
                <span>123 Studio Lane, Creative District<br />New York, NY 10001</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={18} className="text-premium-gold flex-shrink-0" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={18} className="text-premium-gold flex-shrink-0" />
                <span>hello@machistudio.com</span>
              </li>
            </ul>
          </div>

          {/* Socials */}
          <div>
            <h4 className="text-premium-cream font-playfair text-xl mb-6 tracking-wide">Follow Us</h4>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-gray-400 hover:bg-premium-gold hover:text-premium-black hover:border-premium-gold transition-all duration-300">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-gray-400 hover:bg-premium-gold hover:text-premium-black hover:border-premium-gold transition-all duration-300">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-gray-400 hover:bg-premium-gold hover:text-premium-black hover:border-premium-gold transition-all duration-300">
                <Twitter size={18} />
              </a>
            </div>
          </div>

        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-sm font-inter text-gray-500">
          <p>&copy; {new Date().getFullYear()} Machi Photography. All rights reserved.</p>
          <div className="flex space-x-6">
            <Link to="#" className="hover:text-premium-gold transition-colors duration-300">Privacy Policy</Link>
            <Link to="#" className="hover:text-premium-gold transition-colors duration-300">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
