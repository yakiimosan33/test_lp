import React from 'react';
import { Disc, ExternalLink } from 'lucide-react';
import { Album } from '../types';

const albums: Album[] = [
  {
    id: '1',
    title: 'Digital Ghosts',
    year: '2025',
    coverUrl: 'https://picsum.photos/seed/album1/600/600',
    tracks: ['Neon Tears', 'Cyber Heart', 'Mainframe Breach'],
    streamingLink: '#'
  },
  {
    id: '2',
    title: 'Midnight Protocol',
    year: '2023',
    coverUrl: 'https://picsum.photos/seed/album2/600/600',
    tracks: ['Night Drive', 'Analog Dreams', 'System Failure'],
    streamingLink: '#'
  },
  {
    id: '3',
    title: 'Retrograde',
    year: '2021',
    coverUrl: 'https://picsum.photos/seed/album3/600/600',
    tracks: ['VHS Memory', 'Synthwave Sunset', 'Rewind'],
    streamingLink: '#'
  }
];

const Discography: React.FC = () => {
  return (
    <section id="music" className="py-24 bg-neon-dark relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-16 border-b border-gray-800 pb-4">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-2">DISCOGRAPHY</h2>
            <p className="text-neon-purple font-mono">SELECTED WORKS 2021-2025</p>
          </div>
          <Disc className="text-gray-800 w-24 h-24 hidden md:block animate-spin-slow" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {albums.map((album) => (
            <div key={album.id} className="group relative bg-neon-surface p-4 border border-white/5 hover:border-neon-pink/50 transition-all duration-300 hover:-translate-y-2">
              <div className="aspect-square overflow-hidden mb-4 relative">
                <img 
                  src={album.coverUrl} 
                  alt={album.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-sm">
                  <a href={album.streamingLink} className="p-4 bg-white text-black rounded-full hover:bg-neon-cyan hover:text-black transition-colors transform scale-0 group-hover:scale-100 duration-300 delay-100">
                    <ExternalLink size={24} />
                  </a>
                </div>
              </div>
              
              <div className="space-y-1">
                <div className="flex justify-between items-start">
                  <h3 className="text-xl font-bold text-white group-hover:text-neon-pink transition-colors">{album.title}</h3>
                  <span className="text-xs font-mono py-1 px-2 border border-gray-700 rounded text-gray-400">{album.year}</span>
                </div>
                <div className="pt-4 space-y-2">
                  {album.tracks.map((track, i) => (
                    <div key={i} className="flex items-center text-sm text-gray-400 group-hover:text-gray-300">
                      <span className="w-6 font-mono text-xs text-gray-600">0{i+1}</span>
                      {track}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Discography;