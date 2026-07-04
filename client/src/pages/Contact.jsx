import React from 'react';
import { motion } from 'framer-motion';

export default function Contact() {
  return (
    <div className="container mx-auto px-6 py-20">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Get in Touch</h1>
        <p className="text-gray-400 max-w-2xl mx-auto">Have questions about AquaSmart? Drop us a line.</p>
      </div>

      <div className="max-w-xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-8"
        >
          <form className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Name</label>
              <input type="text" className="w-full bg-black/30 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-[#00C2FF] transition-colors" placeholder="John Doe" />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Email</label>
              <input type="email" className="w-full bg-black/30 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-[#00C2FF] transition-colors" placeholder="john@example.com" />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Message</label>
              <textarea rows="5" className="w-full bg-black/30 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-[#00C2FF] transition-colors" placeholder="How can we help you?"></textarea>
            </div>
            
            <button type="button" className="w-full py-4 rounded-lg bg-gradient-to-r from-[#00C2FF] to-blue-600 font-bold hover:shadow-[0_0_20px_rgba(0,194,255,0.4)] transition-all">
              Send Message
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
