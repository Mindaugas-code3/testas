
import React, { useState, useEffect } from 'react';
import { ViewType, Language } from '../types';
import { translations } from '../translations';

interface HeroProps {
  language: Language;
  onNavigate: (view: ViewType, sectionId?: string) => void;
  onExplore?: () => void;
}

const Hero: React.FC<HeroProps> = ({ language, onNavigate, onExplore }) => {
  const t = translations[language].hero;
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const targetDate = new Date('2026-08-20T00:00:00').getTime();
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const difference = targetDate - now;
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60)
        });
      } else {
        clearInterval(timer);
      }
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const TimerBox = ({ value, label }: { value: number, label: string }) => (
    <div className="flex flex-col items-center mx-1 md:mx-4">
      <div className="bg-zinc-900 border border-zinc-800 w-14 h-14 md:w-20 md:h-20 flex items-center justify-center rounded-xl shadow-lg">
        <span className="text-amber-500 font-display text-2xl md:text-4xl font-bold">{value.toString().padStart(2, '0')}</span>
      </div>
      <span className="text-zinc-500 text-[8px] md:text-xs uppercase tracking-[0.2em] font-bold mt-2">{label}</span>
    </div>
  );

  return (
    <div className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-black py-20">
      <div className="absolute inset-0 bg-mesh opacity-50 z-0"></div>
      <div className="relative z-10 text-center px-4 max-w-5xl">
        <div className="flex flex-col items-center justify-center gap-1 mb-6 text-center animate-in fade-in slide-in-from-top-4 duration-1000">
          <div className="text-amber-500 font-display font-bold tracking-[0.3em] text-xl md:text-2xl lg:text-3xl uppercase">{t.location}</div>
          <div className="text-amber-500 font-display font-bold tracking-[0.3em] text-xl md:text-2xl lg:text-3xl uppercase opacity-80">{t.subLocation}</div>
        </div>

        <h1 className="font-biker text-4xl md:text-[6rem] lg:text-[7rem] text-white mb-8 drop-shadow-2xl leading-tight md:leading-none italic uppercase tracking-tighter transform -skew-x-3">
          {t.title} <br /> <span className="text-amber-500">{t.titleAccent}</span>
        </h1>

        <div className="flex justify-center mb-8 md:mb-12">
          <TimerBox value={timeLeft.days} label={t.days} />
          <TimerBox value={timeLeft.hours} label={t.hours} />
          <TimerBox value={timeLeft.minutes} label={t.mins} />
          <TimerBox value={timeLeft.seconds} label={t.secs} />
        </div>

        <p className="text-zinc-400 text-sm md:text-lg lg:text-xl mb-10 max-w-2xl mx-auto font-medium leading-relaxed px-4">{t.description}</p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full px-6">
          <button onClick={() => onNavigate('landing', 'register')} className="group relative inline-flex items-center justify-center px-8 md:px-10 py-3 md:py-4 font-bold text-black bg-amber-500 font-display text-lg md:text-xl rounded-md hover:bg-amber-400 w-full sm:w-auto shadow-xl">
            {t.ctaPrimary}
          </button>
          <button onClick={onExplore} className="px-8 md:px-10 py-3 md:py-4 font-bold text-white border-2 border-zinc-800 rounded-md hover:bg-zinc-900 font-display text-lg md:text-xl w-full sm:w-auto shadow-xl">
            {t.ctaSecondary}
          </button>
        </div>

        <div className="flex flex-col items-center gap-3 mt-6">
          <span className="text-zinc-500 text-[9px] uppercase tracking-[0.3em] font-bold">{t.share}</span>
          <div className="flex gap-4">
            <button className="w-9 h-9 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center hover:bg-amber-500 hover:text-black transition-all text-zinc-400">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"/></svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
