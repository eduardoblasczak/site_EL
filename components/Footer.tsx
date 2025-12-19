import React from 'react';
import { Heart } from 'lucide-react';
import { COUPLE_NAMES } from '../constants';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-rose-900 text-rose-100 py-8 text-center px-4">
      <div className="flex items-center justify-center gap-2 mb-2">
        <span className="font-script text-2xl">Feito com</span>
        <Heart className="w-5 h-5 text-rose-400 fill-rose-400 animate-pulse" />
        <span className="font-script text-2xl">por {COUPLE_NAMES.me}</span>
      </div>
      <p className="font-sans text-xs opacity-70">
        &copy; {currentYear} • Dedicado a {COUPLE_NAMES.partner}
      </p>
    </footer>
  );
};

export default Footer;
