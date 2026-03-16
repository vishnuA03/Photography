import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, User, Mail, Phone, MapPin, CheckCircle } from 'lucide-react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import Button from '../components/ui/Button';

// Inject custom styles for DatePicker to match our theme
const datePickerStyles = `
  .react-datepicker-wrapper { width: 100%; display: block; }
  .react-datepicker__input-container { width: 100%; display: block; }
  .react-datepicker { font-family: 'Inter', sans-serif; background-color: #121212; border: 1px solid rgba(255,255,255,0.1); border-radius: 4px; color: #F5F5F0; }
  .react-datepicker__header { background-color: #0A0A0A; border-bottom: 1px solid rgba(255,255,255,0.1); }
  .react-datepicker__current-month, .react-datepicker-time__header, .react-datepicker-year-header { color: #C5A059; font-weight: 500; }
  .react-datepicker__day-name, .react-datepicker__day, .react-datepicker__time-name { color: #F5F5F0; }
  .react-datepicker__day:hover { background-color: rgba(197, 160, 89, 0.2); }
  .react-datepicker__day--selected, .react-datepicker__day--keyboard-selected { background-color: #C5A059; color: #0A0A0A; font-weight: bold; }
  .react-datepicker__day--disabled { color: rgba(255,255,255,0.2); }
  .react-datepicker__navigation-icon::before { border-color: #C5A059; }
`;

const InputGroup = ({ icon: Icon, label, children }) => (
  <div className="relative group w-full">
    <label className="block text-xs font-inter uppercase tracking-widest text-premium-gold mb-2">{label}</label>
    <div className="relative flex items-center">
      {Icon && <Icon size={18} className="absolute left-4 text-gray-500 group-focus-within:text-premium-gold transition-colors duration-300" />}
      {children}
    </div>
  </div>
);

const Booking = () => {
  const [startDate, setStartDate] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
    }, 2000);
  };

  return (
    <div className="w-full bg-premium-black pt-28 pb-32 min-h-screen flex flex-col items-center">
      <style>{datePickerStyles}</style>

      {/* Header */}
      <div className="text-center px-4 max-w-3xl mx-auto mb-16">
        <motion.span 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-premium-gold font-inter text-sm tracking-widest uppercase mb-4 block"
        >
          Let's Work Together
        </motion.span>
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl md:text-6xl text-premium-cream font-playfair leading-tight mb-6"
        >
          Reserve Your <br/> <span className="text-premium-gold italic">Masterpiece</span>
        </motion.h1>
      </div>

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 flex flex-col lg:flex-row gap-16">
        
        {/* Contact Info Sidebar */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:w-1/3 space-y-12"
        >
          <div className="glass p-10 h-full">
            <h3 className="text-2xl font-playfair text-premium-cream mb-8 border-b border-white/10 pb-4">Direct Contact</h3>
            
            <div className="space-y-8 font-inter">
              <div className="flex items-start gap-4 group">
                <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:border-premium-gold transition-colors duration-300 bg-black/40">
                  <Mail size={20} className="text-premium-gold" />
                </div>
                <div>
                  <h4 className="text-white text-sm uppercase tracking-widest mb-1">Email</h4>
                  <a href="mailto:hello@machistudio.com" className="text-gray-400 hover:text-white transition-colors">hello@machistudio.com</a>
                </div>
              </div>
              
              <div className="flex items-start gap-4 group">
                <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:border-premium-gold transition-colors duration-300 bg-black/40">
                  <Phone size={20} className="text-premium-gold" />
                </div>
                <div>
                  <h4 className="text-white text-sm uppercase tracking-widest mb-1">Phone / WhatsApp</h4>
                  <a href="tel:+15551234567" className="text-gray-400 hover:text-white transition-colors">+1 (555) 123-4567</a>
                </div>
              </div>

              <div className="flex items-start gap-4 group">
                <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:border-premium-gold transition-colors duration-300 bg-black/40">
                  <MapPin size={20} className="text-premium-gold" />
                </div>
                <div>
                  <h4 className="text-white text-sm uppercase tracking-widest mb-1">Studio</h4>
                  <p className="text-gray-400">123 Studio Lane, Creative Dist.<br/>New York, NY 10001</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Booking Form */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="lg:w-2/3"
        >
          <div className="glass-dark p-8 md:p-12 relative overflow-hidden">
            
            <AnimatePresence mode="wait">
              {!submitSuccess ? (
                <motion.form 
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, y: -20 }}
                  onSubmit={handleSubmit}
                  className="space-y-8"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <InputGroup icon={User} label="Full Name">
                      <input type="text" required placeholder="John Doe" className="w-full bg-black/40 border border-white/10 focus:border-premium-gold focus:ring-1 focus:ring-premium-gold rounded-sm px-12 py-4 text-white placeholder-gray-600 outline-none transition-all duration-300 font-inter" />
                    </InputGroup>
                    
                    <InputGroup icon={Phone} label="Phone Number">
                      <input type="tel" required placeholder="+1 (555) 000-0000" className="w-full bg-black/40 border border-white/10 focus:border-premium-gold focus:ring-1 focus:ring-premium-gold rounded-sm px-12 py-4 text-white placeholder-gray-600 outline-none transition-all duration-300 font-inter" />
                    </InputGroup>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <InputGroup icon={Mail} label="Email Address">
                      <input type="email" required placeholder="john@example.com" className="w-full bg-black/40 border border-white/10 focus:border-premium-gold focus:ring-1 focus:ring-premium-gold rounded-sm px-12 py-4 text-white placeholder-gray-600 outline-none transition-all duration-300 font-inter" />
                    </InputGroup>
                    
                    <InputGroup icon={Calendar} label="Event Date">
                      <div className="w-full">
                        <DatePicker
                          selected={startDate}
                          onChange={(date) => setStartDate(date)}
                          minDate={new Date()}
                          placeholderText="Select a date"
                          className="w-full bg-black/40 border border-white/10 focus:border-premium-gold focus:ring-1 focus:ring-premium-gold rounded-sm px-12 py-4 text-white placeholder-gray-600 outline-none transition-all duration-300 font-inter"
                          required
                        />
                      </div>
                    </InputGroup>
                  </div>

                  <InputGroup label="Shoot Type">
                    <select required className="w-full bg-black/40 border border-white/10 focus:border-premium-gold focus:ring-1 focus:ring-premium-gold rounded-sm px-4 py-4 text-white appearance-none outline-none transition-all duration-300 font-inter cursor-pointer">
                      <option value="" disabled selected className="text-gray-600">Select session type</option>
                      <option value="wedding" className="bg-premium-charcoal">Wedding Coverage</option>
                      <option value="pre-wedding" className="bg-premium-charcoal">Pre-Wedding / Engagement</option>
                      <option value="portrait" className="bg-premium-charcoal">Personal / Fashion Portrait</option>
                      <option value="event" className="bg-premium-charcoal">Corporate / Private Event</option>
                    </select>
                  </InputGroup>

                  <InputGroup label="Project Details & Location">
                    <textarea rows="4" required placeholder="Tell us about your vision, location, and any specific requirements..." className="w-full bg-black/40 border border-white/10 focus:border-premium-gold focus:ring-1 focus:ring-premium-gold rounded-sm px-4 py-4 text-white placeholder-gray-600 outline-none transition-all duration-300 font-inter resize-none"></textarea>
                  </InputGroup>

                  <div className="pt-4">
                    <Button 
                      type="submit" 
                      variant="primary" 
                      size="lg" 
                      className="w-full md:w-auto min-w-[200px]"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <div className="flex items-center gap-2">
                          <div className="w-4 h-4 border-2 border-premium-black border-t-transparent rounded-full animate-spin"></div>
                          <span>Sending...</span>
                        </div>
                      ) : (
                        "Request Booking"
                      )}
                    </Button>
                  </div>
                </motion.form>
              ) : (
                <motion.div 
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center text-center py-20"
                >
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
                    className="w-24 h-24 bg-premium-gold/10 rounded-full flex items-center justify-center mb-6"
                  >
                    <CheckCircle size={48} className="text-premium-gold" />
                  </motion.div>
                  <h3 className="text-3xl font-playfair text-premium-cream mb-4">Request Received</h3>
                  <p className="text-gray-400 font-inter max-w-md mx-auto leading-relaxed mb-8">
                    Thank you. Your booking request has been securely transmitted. Our studio manager will reach out within 24 hours to confirm availability and discuss styling.
                  </p>
                  <Button variant="outline" onClick={() => setSubmitSuccess(false)}>
                    Submit Another
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>

          </div>
        </motion.div>

      </div>
    </div>
  );
};

export default Booking;
