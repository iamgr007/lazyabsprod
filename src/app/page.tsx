'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import MusicCatalog, { type Track } from '@/components/MusicCatalog';
import MusicPlayer from '@/components/MusicPlayer';
import About from '@/components/About';
import Blog from '@/components/Blog';
import Footer from '@/components/Footer';

export default function Home() {
  const [currentTrack, setCurrentTrack] = useState<Track | null>(null);

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <MusicCatalog onTrackSelect={(track) => setCurrentTrack(track)} />
        <About />
        <Blog />
      </main>
      <Footer />
      <MusicPlayer
        track={currentTrack}
        onClose={() => setCurrentTrack(null)}
      />
      {currentTrack && <div style={{ height: '90px' }} />}
    </>
  );
}
