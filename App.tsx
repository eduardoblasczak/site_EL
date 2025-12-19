import React from 'react';
import Hero from './components/Hero';
import Timeline from './components/Timeline';
import Gallery from './components/Gallery';
import LoveLetter from './components/LoveLetter';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <main className="w-full min-h-screen overflow-x-hidden selection:bg-rose-200 selection:text-rose-900">
      <Hero />
      <Timeline />
      <Gallery />
      <LoveLetter />
      <Footer />
    </main>
  );
};

export default App;
