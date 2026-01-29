import React from 'react';
import { Play, ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <div className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat transform scale-105"
        style={{ 
          backgroundImage: 'url("https://picsum.photos/seed/cyberpunkcity/1920/1080")',
          filter: 'brightness(0.4) contrast(1.2)'
        }}
      ></div>
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 z-0 bg-gradient-to-t from-neon-dark via-transparent to-neon-dark/50"></div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <h2 className="text-neon-cyan tracking-[0.5em] text-sm md:text-lg mb-4 font-mono animate-pulse">
          NEW ALBUM "DIGITAL GHOSTS" OUT NOW
        </h2>
        <h1 className="text-6xl md:text-8xl font-black text-white mb-6 neon-text-glow tracking-tighter">
          FUTURE <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-pink to-neon-purple">NOSTALGIA</span>
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-300 mb-10 font-light">
          Experience the sound of a tomorrow that never came. 
          Synth-driven melodies for the digital soul.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button className="group relative px-8 py-4 bg-neon-pink text-white font-bold tracking-wider uppercase overflow-hidden skew-x-[-10deg] transition-transform hover:skew-x-[-10deg] hover:scale-105 active:scale-95">
            <span className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></span>
            <div className="flex items-center gap-2 skew-x-[10deg]">
              <Play fill="currentColor" size={20} />
              <span>Stream Now</span>
            </div>
          </button>
          
          <button className="group px-8 py-4 border border-neon-cyan text-neon-cyan font-bold tracking-wider uppercase skew-x-[-10deg] hover:bg-neon-cyan/10 transition-all hover:scale-105 active:scale-95">
            <div className="flex items-center gap-2 skew-x-[10deg]">
              <span>Tour Dates</span>
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </div>
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 opacity-50 animate-bounce">
        <span className="text-xs tracking-widest text-gray-400">SCROLL</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-neon-pink to-transparent"></div>
      </div>
    </div>
  );
};

export default Hero;