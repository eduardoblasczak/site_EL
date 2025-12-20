import React from 'react';
import { Heart } from 'lucide-react';
import { COUPLE_NAMES } from '../src/constants';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-rose-900 text-rose-100 py-8 text-center px-4">
      <div className="flex items-center justify-center gap-2 mb-2">
        <span className="font-script text-2xl">Feito com Carinho!</span>
      </div>
      <p className="font-sans text-xs opacity-70">
      </p>
    </footer>
  );
};

export default Footer;
