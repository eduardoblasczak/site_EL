import React from 'react';
import { motion } from 'framer-motion';
import { TIMELINE_DATA } from '../src/constants';
import { TimelineEvent } from '../types';

const Timeline: React.FC = () => {
  return (
    <section className="py-20 px-4 bg-rose-50 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        {/* Cabeçalho da Seção */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="font-serif text-4xl md:text-5xl text-rose-900 mb-4">Nossos Momentos</h2>
          <div className="w-24 h-1 bg-rose-300 mx-auto rounded-full"></div>
        </motion.div>

        {/* Lista de Eventos */}
        <div className="flex flex-col gap-16 md:gap-24">
          {TIMELINE_DATA.map((event, index) => (
            <TimelineItem key={event.id} event={event} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

const TimelineItem: React.FC<{ event: TimelineEvent; index: number }> = ({ event, index }) => {
  // Define se é par ou ímpar para alternar os lados
  const isEven = index % 2 === 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7 }}
      // Flex-col no mobile (um embaixo do outro), Flex-row no desktop (lado a lado)
      // Se for par (isEven), inverte a ordem (row-reverse)
      className={`flex flex-col items-center md:items-center gap-8 md:gap-12 ${
        isEven ? 'md:flex-row' : 'md:flex-row-reverse'
      }`}
    >
      {/* Lado da Imagem (Moldura) */}
      <div className="w-full md:w-1/2 flex justify-center">
        <div className="relative group">
           {/* Efeito de rotação suave na moldura */}
          <div className={`
            p-3 bg-white shadow-xl rounded-lg transform transition-transform duration-500 hover:scale-105 hover:rotate-0
            ${isEven ? '-rotate-2' : 'rotate-2'}
          `}>
            <div className="overflow-hidden rounded h-64 md:h-80 w-full aspect-[4/3]">
              <img 
                src={event.image} 
                alt={event.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          {/* Pequeno detalhe decorativo atrás da foto */}
          <div className={`absolute -z-10 top-4 bottom-4 w-full bg-rose-200 rounded-lg ${isEven ? 'left-4' : 'right-4'}`}></div>
        </div>
      </div>

      {/* Lado do Texto */}
      <div className="w-full md:w-1/2 text-center md:text-left px-4">
        <span className="inline-block px-4 py-1 bg-rose-200 text-rose-900 text-sm font-bold rounded-full mb-4 shadow-sm">
          {event.date}
        </span>
        <h3 className="font-serif text-3xl md:text-4xl text-rose-900 mb-4">
          {event.title}
        </h3>
        <p className="font-sans text-gray-600 leading-relaxed text-lg">
          {event.description}
        </p>
      </div>
    </motion.div>
  );
};

export default Timeline;