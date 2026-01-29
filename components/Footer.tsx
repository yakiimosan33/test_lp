import React from 'react';
import { Twitter, Instagram, Youtube, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-black py-12 border-t border-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 items-center">
          
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-bold text-white font-mono tracking-widest mb-2">
              NEON<span className="text-neon-pink">HORIZON</span>
            </h3>
            <p className="text-gray-500 text-sm">
              © 2025 Neon Horizon Records.<br/>All rights reserved in this reality.
            </p>
          </div>

          <div className="flex justify-center gap-6">
            {[Twitter, Instagram, Youtube, Mail].map((Icon, i) => (
              <a 
                key={i} 
                href="#" 
                className="text-gray-500 hover:text-neon-cyan transition-colors hover:scale-110 transform duration-200"
              >
                <Icon size={24} />
              </a>
            ))}
          </div>

          <div className="text-center md:text-right">
             <form className="flex flex-col sm:flex-row gap-2 justify-end">
               <input 
                 type="email" 
                 placeholder="Join the resistance..." 
                 className="bg-gray-900 border border-gray-800 text-white px-4 py-2 rounded focus:outline-none focus:border-neon-purple text-sm"
               />
               <button className="bg-neon-purple text-white px-4 py-2 rounded text-sm font-bold hover:bg-neon-pink transition-colors">
                 SUBSCRIBE
               </button>
             </form>
          </div>
          
        </div>
      </div>
    </footer>
  );
};

export default Footer;