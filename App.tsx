import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Discography from './components/Discography';
import LyricsGenerator from './components/LyricsGenerator';
import Tour from './components/Tour';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-neon-dark text-white selection:bg-neon-pink selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <Discography />
        <LyricsGenerator />
        <Tour />
      </main>
      <Footer />
    </div>
  );
}

export default App;