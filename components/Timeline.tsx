import React from 'react';
import { motion } from 'framer-motion';
import { Heart, MapPin, Star, Calendar } from 'lucide-react';
import { TIMELINE_DATA } from '../constants';
import { TimelineEvent } from '../types';

const Timeline: React.FC = () => {
  return (
    <section className="py-20 px-4 bg-rose-50 overflow-hidden">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-4xl md:text-5xl text-rose-900 mb-4">Nossos Momentos</h2>
          <div className="w-24 h-1 bg-rose-300 mx-auto rounded-full"></div>
        </motion.div>

        <div className="relative">
          {/* Central Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-1 bg-rose-200 transform md:-translate-x-1/2"></div>

          {TIMELINE_DATA.map((event, index) => (
            <TimelineItem key={event.id} event={event} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

const TimelineItem: React.FC<{ event: TimelineEvent; index: number }> = ({ event, index }) => {
  const isEven = index % 2 === 0;

  const IconComponent = () => {
    switch (event.icon) {
      case 'map': return <MapPin className="w-6 h-6 text-white" />;
      case 'star': return <Star className="w-6 h-6 text-white" />;
      case 'ring': return <Heart className="w-6 h-6 text-white fill-white" />;
      default: return <Calendar className="w-6 h-6 text-white" />;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: isEven ? -50 : 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      className={`relative flex items-center justify-between md:justify-normal mb-12 ${
        isEven ? 'md:flex-row-reverse' : 'md:flex-row'
      }`}
    >
      {/* Empty space for desktop layout alignment */}
      <div className="hidden md:block w-5/12"></div>

      {/* Icon Node */}
      <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 -translate-x-1/2 flex items-center justify-center w-10 h-10 rounded-full bg-rose-400 border-4 border-rose-100 z-10 shadow-lg">
        <IconComponent />
      </div>

      {/* Content Card */}
      <div className={`w-full md:w-5/12 pl-12 md:pl-0 ${isEven ? 'md:pr-8 md:text-right' : 'md:pl-8 md:text-left'}`}>
        <div className="bg-white p-6 rounded-xl shadow-md border-b-4 border-rose-200 hover:shadow-xl transition-shadow duration-300">
          <span className="inline-block px-3 py-1 bg-rose-100 text-rose-800 text-sm font-bold rounded-full mb-2">
            {event.date}
          </span>
          <h3 className="font-serif text-xl font-bold text-gray-800 mb-2">{event.title}</h3>
          <p className="font-sans text-gray-600 leading-relaxed text-sm md:text-base">
            {event.description}
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default Timeline;
