
import React from 'react';
import { Language } from '../types';
import { translations } from '../translations';

interface SponsorsProps {
  language: Language;
  onNavigate: (view: 'sponsors') => void;
}

const Sponsors: React.FC<SponsorsProps> = ({ language, onNavigate }) => {
  const t = translations[language].sponsors;

  return (
    <div className="py-12 border-t border-zinc-900">
      <button 
        onClick={() => onNavigate('sponsors')}
        className="block w-full text-center group transition-transform hover:scale-105"
      >
        <p className="text-zinc-500 text-xs uppercase tracking-[0.3em] mb-2 group-hover:text-amber-500 transition-colors font-black">{t.labels.partners}</p>
        <p className="text-[10px] text-zinc-700 uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all -translate-y-2 group-hover:translate-y-0">{t.labels.meet}</p>
      </button>
      
      <div className="relative flex overflow-hidden mt-10">
        <div className="flex animate-marquee whitespace-nowrap">
          {[...t.marquee, ...t.marquee].map((item, idx) => (
            <div key={idx} className="flex items-center justify-center mx-12">
              <span className={`text-3xl md:text-4xl font-display font-bold transition-colors cursor-default select-none ${item === 'PALANGA CITY' ? 'text-zinc-600' : 'text-amber-500/40 hover:text-amber-500'}`}>
                {item.toUpperCase()}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Sponsors;
