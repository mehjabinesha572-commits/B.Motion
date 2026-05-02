import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { useToast } from '../components/ui/Toast';

export default function Contact() {
  const { showToast } = useToast();
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      showToast("Message sent successfully! We'll get back to you soon.");
      setFormData({ name: '', email: '', message: '' });
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h1 className="text-4xl md:text-5xl font-display font-bold mb-6">Get in <span className="text-bmotion-red">Touch</span></h1>
        <p className="text-xl text-gray-400">
          Have questions about a car or need assistance with your budget? Our team is ready to help.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-8"
        >
          <h2 className="text-3xl font-display font-bold mb-8">Contact Information</h2>
          
          <div className="flex items-start gap-4">
            <div className="bg-bmotion-red/20 p-3 rounded-lg text-bmotion-red">
              <MapPin className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-lg mb-1">Our Location</h4>
              <p className="text-gray-400">123 Car Street, Banani<br/>Dhaka 1213, Bangladesh</p>
            </div>
          </div>
          
          <div className="flex items-start gap-4">
            <div className="bg-bmotion-red/20 p-3 rounded-lg text-bmotion-red">
              <Phone className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-lg mb-1">Phone Number</h4>
              <p className="text-gray-400">+880 1234 567 890<br/>+880 9876 543 210</p>
            </div>
          </div>
          
          <div className="flex items-start gap-4">
            <div className="bg-bmotion-red/20 p-3 rounded-lg text-bmotion-red">
              <Mail className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-lg mb-1">Email Address</h4>
              <p className="text-gray-400">info@bmotioncars.com<br/>support@bmotioncars.com</p>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <div className="bg-bmotion-gray border border-white/5 p-8 rounded-2xl">
            <h3 className="text-2xl font-display font-bold mb-6">Send a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">Full Name</label>
                <input 
                  type="text" 
                  required
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-bmotion-red transition-colors"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">Email Address</label>
                <input 
                  type="email" 
                  required
                  value={formData.email}
                  onChange={e => setFormData({...formData, email: e.target.value})}
                  className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-bmotion-red transition-colors"
                  placeholder="john@example.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">Your Message</label>
                <textarea 
                  required
                  rows={4}
                  value={formData.message}
                  onChange={e => setFormData({...formData, message: e.target.value})}
                  className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-bmotion-red transition-colors resize-none"
                  placeholder="How can we help you?"
                ></textarea>
              </div>
              <button 
                type="submit"
                className="w-full bg-bmotion-red hover:bg-red-700 text-white font-bold px-8 py-4 rounded-xl transition-colors flex items-center justify-center gap-2 mt-4"
              >
                Send Message <Send className="w-5 h-5" />
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
