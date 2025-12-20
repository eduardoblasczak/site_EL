import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import { LOVE_LETTER_TEXT, COUPLE_NAMES } from '../src/constants';

const LoveLetter: React.FC = () => {
  return (
    <section className="py-24 px-4 bg-rose-50 flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-2xl w-full bg-white p-8 md:p-12 rounded-lg shadow-2xl relative"
      >
        {/* Decorative elements */}
        <div className="absolute -top-6 -left-6 text-rose-200">
          <Quote size={64} fill="currentColor" />
        </div>
        <div className="absolute -bottom-6 -right-6 text-rose-200 rotate-180">
          <Quote size={64} fill="currentColor" />
        </div>

        <div className="relative z-10 text-center">
          <h2 className="font-script text-5xl text-rose-800 mb-8">Para você...</h2>
          
          <div className="font-serif text-lg md:text-xl text-gray-700 leading-loose whitespace-pre-line italic">
            {LOVE_LETTER_TEXT}
          </div>

          <div className="mt-10 flex flex-col items-center">
             <div className="w-16 h-1 bg-rose-300 mb-4"></div>
             <p className="font-sans font-bold text-rose-900 uppercase tracking-widest text-sm">
               Com amor, {COUPLE_NAMES.me}
             </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default LoveLetter;
