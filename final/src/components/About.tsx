
import React from 'react';
import { Language } from '../types';
import { translations } from '../translations';

interface AboutProps {
  language: Language;
  onNavigate: (view: 'landing' | 'schedule' | 'legend', sectionId?: string) => void;
}

const About: React.FC<AboutProps> = ({ language, onNavigate }) => {
  const t = translations[language].about;
  const icons = ['🏁', '🛠️', '🎸', '🏍️'];
  const paradeRouteUrl = "https://maps.app.goo.gl/YDrPkPgFYiUAMtDL8";

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-20">
        <h2 className="text-amber-500 font-display font-black uppercase tracking-[0.4em] text-sm mb-4">{t.subtitle}</h2>
        <h3 className="text-5xl md:text-7xl font-display font-black text-white mb-8 italic uppercase tracking-tighter">{t.title} <span className="text-amber-500">{t.titleAccent}</span></h3>
        <p className="text-zinc-400 max-w-3xl mx-auto text-xl leading-relaxed font-medium">{t.description}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {t.features.map((feature, idx) => (
          <button 
            key={feature.title}
            onClick={() => idx === 3 ? window.open(paradeRouteUrl, '_blank') : onNavigate('schedule')}
            className="group relative bg-zinc-900/40 backdrop-blur-xl p-10 rounded-3xl border border-white/5 hover:border-amber-500/40 transition-all duration-500 text-left flex flex-col items-start w-full shadow-2xl overflow-hidden"
          >
            <div className="text-5xl mb-6 group-hover:scale-125 transition-transform duration-500">{icons[idx]}</div>
            <h4 className="text-2xl font-black text-white mb-4 font-display uppercase tracking-tight relative z-10">{feature.title}</h4>
            <p className="text-zinc-500 group-hover:text-zinc-300 transition-colors leading-relaxed font-medium mb-8 relative z-10">{feature.desc}</p>
            <div className="mt-auto pt-4 flex items-center text-amber-500 font-black text-xs uppercase tracking-widest translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
              {idx === 3 ? t.viewRoute : t.viewSchedule}
              <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default About;
