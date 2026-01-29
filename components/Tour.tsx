import React from 'react';
import { Calendar, MapPin, Ticket } from 'lucide-react';
import { TourDate } from '../types';

const tourDates: TourDate[] = [
  { id: '1', date: 'OCT 15', city: 'NEO TOKYO', venue: 'Cyber Dome', status: 'Sold Out' },
  { id: '2', date: 'OCT 18', city: 'LOS ANGELES', venue: 'The Echo Plex', status: 'Available' },
  { id: '3', date: 'OCT 22', city: 'LONDON', venue: 'Fabric Future', status: 'Few Left' },
  { id: '4', date: 'OCT 25', city: 'BERLIN', venue: 'Berghain 2.0', status: 'Available' },
  { id: '5', date: 'OCT 31', city: 'NEW YORK', venue: 'Terminal 5', status: 'Available' },
];

const Tour: React.FC = () => {
  return (
    <section id="tour" className="py-24 bg-neon-dark relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-12 text-center tracking-tight">
          WORLD TOUR <span className="text-neon-pink">2025</span>
        </h2>

        <div className="space-y-4">
          {tourDates.map((tour) => (
            <div 
              key={tour.id} 
              className="group flex flex-col md:flex-row items-center justify-between p-6 bg-white/5 border border-white/5 hover:border-neon-cyan hover:bg-white/10 transition-all duration-300 rounded-lg"
            >
              <div className="flex flex-col md:flex-row items-center gap-6 md:gap-12 w-full md:w-auto text-center md:text-left mb-4 md:mb-0">
                <div className="flex flex-col">
                  <span className="text-2xl font-bold text-white font-mono">{tour.date}</span>
                </div>
                
                <div className="flex flex-col">
                  <h3 className="text-xl font-bold text-neon-cyan flex items-center gap-2 justify-center md:justify-start">
                     {tour.city}
                  </h3>
                  <span className="text-gray-400 flex items-center gap-2 justify-center md:justify-start">
                    <MapPin size={14} /> {tour.venue}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-4">
                {tour.status === 'Sold Out' ? (
                   <span className="px-4 py-2 border border-red-500/50 text-red-500 text-sm font-bold uppercase rounded opacity-70 cursor-not-allowed">
                     Sold Out
                   </span>
                ) : (
                  <button className="px-6 py-2 bg-white text-black font-bold uppercase text-sm hover:bg-neon-pink hover:text-white transition-colors flex items-center gap-2">
                    <Ticket size={16} /> Get Tickets
                    {tour.status === 'Few Left' && <span className="ml-2 text-[10px] bg-red-600 text-white px-1 rounded animate-pulse">FAST</span>}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
            <p className="text-gray-500 text-sm">More dates to be announced via neural uplink.</p>
        </div>
      </div>
    </section>
  );
};

export default Tour;