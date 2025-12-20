import React from 'react';
import { motion } from 'framer-motion';
import { GALLERY_PHOTOS } from '../src/constants';

const Gallery: React.FC = () => {
  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-4xl md:text-5xl text-rose-900 mb-4">Galeria de Memórias</h2>
          <p className="text-gray-500 font-sans max-w-lg mx-auto">
            Pequenos registros dos nossos dias juntinhos.
          </p>
        </motion.div>

        {/* Masonry Layout using Tailwind columns */}
        <div className="columns-2 md:columns-3 gap-4 space-y-4">
          {GALLERY_PHOTOS.map((photo, index) => (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="break-inside-avoid relative group rounded-lg overflow-hidden shadow-lg cursor-pointer"
            >
              <div className={`w-full bg-gray-200 ${photo.aspectRatio || 'aspect-auto'}`}>
                <img
                  src={photo.url}
                  alt={photo.caption}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-in-out"
                  loading="lazy"
                />
              </div>
              
              {/* Overlay with Caption */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <p className="text-white font-serif italic text-lg">{photo.caption}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
