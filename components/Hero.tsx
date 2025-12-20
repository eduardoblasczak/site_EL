import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { START_DATE, HERO_IMAGE } from '../src/constants';
import { CountdownTime } from '../types';

const Hero: React.FC = () => {
  const [timeElapsed, setTimeElapsed] = useState<CountdownTime>({
    years: 0,
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      const start = new Date(START_DATE).getTime();
      const now = new Date().getTime();
      const difference = now - start;

      const years = Math.floor(difference / (1000 * 60 * 60 * 24 * 365));
      const days = Math.floor((difference % (1000 * 60 * 60 * 24 * 365)) / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setTimeElapsed({ years, days, hours, minutes, seconds });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-4">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={HERO_IMAGE} 
          alt="Casal" 
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-rose-900/40 backdrop-blur-[2px]"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <div className="flex justify-center mb-6">
            <Heart className="w-16 h-16 text-rose-300 fill-rose-300 animate-pulse" />
          </div>
          
          <h1 className="font-script text-6xl md:text-8xl mb-4 text-rose-100 drop-shadow-lg">
            Nossa História
          </h1>
          
          <p className="font-serif text-xl md:text-3xl font-light tracking-widest uppercase mb-12 drop-shadow-md">
            Dois anos de muito amor
          </p>

          {/* Countdown Grid */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 md:gap-8">
            <TimeUnit value={timeElapsed.years} label="Anos" />
            <TimeUnit value={timeElapsed.days} label="Dias" />
            <TimeUnit value={timeElapsed.hours} label="Horas" />
            <TimeUnit value={timeElapsed.minutes} label="Min" />
            <TimeUnit value={timeElapsed.seconds} label="Seg" />
          </div>
        </motion.div>
      </div>
      
      {/* Scroll indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center pt-2">
          <div className="w-1 h-2 bg-white rounded-full"></div>
        </div>
      </motion.div>
    </section>
  );
};

const TimeUnit: React.FC<{ value: number; label: string }> = ({ value, label }) => (
  <div className="flex flex-col items-center bg-white/10 backdrop-blur-md rounded-lg p-3 border border-white/20">
    <span className="text-3xl md:text-5xl font-serif font-bold">{value}</span>
    <span className="text-xs md:text-sm uppercase tracking-wider mt-1 text-rose-100">{label}</span>
  </div>
);

export default Hero;
