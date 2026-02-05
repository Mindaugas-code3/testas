
import React, { useState, useEffect, useRef } from 'react';
import { Language } from '../types';
import { translations } from '../translations';

interface RegistrationFormProps {
  language: Language;
}

const RegistrationForm: React.FC<RegistrationFormProps> = ({ language }) => {
  const t = translations[language].registration;
  const [isSubmitted, setIsSubmitted] = useState(false);
  // Set confirmed riders to 0 to "keep it real" as requested
  const [realTimeTotal, setRealTimeTotal] = useState(0);
  const [displayCount, setDisplayCount] = useState(0);
  const targetRegistrations = 5000;
  const sectionRef = useRef<HTMLDivElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    // Only animate when scrolled into view
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          let startTimestamp: number | null = null;
          const duration = 2500;
          const step = (timestamp: number) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            const easeOut = 1 - Math.pow(1 - progress, 4);
            setDisplayCount(Math.floor(easeOut * realTimeTotal));
            if (progress < 1) window.requestAnimationFrame(step);
          };
          window.requestAnimationFrame(step);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [realTimeTotal, hasAnimated]);

  const percentage = Math.max(0, Math.min(displayCount / targetRegistrations, 1));
  // Rotation fixed: 0% is 0 degrees (pointing left), 100% is 180 degrees (pointing right)
  const rotation = percentage * 180;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTimeout(() => {
      setIsSubmitted(true);
      // In a real app, this would update a database and reflect in realTimeTotal
    }, 800);
  };

  if (isSubmitted) {
    return (
      <div className="max-w-2xl mx-auto text-center px-4 py-16 bg-zinc-900 rounded-3xl border border-amber-500/30 shadow-2xl">
        <div className="w-20 h-20 bg-amber-500 text-black rounded-full flex items-center justify-center mx-auto mb-6 text-4xl shadow-xl animate-bounce">✓</div>
        <h3 className="text-4xl font-display font-bold text-white mb-4 italic uppercase tracking-tighter">{t.success.title}</h3>
        <p className="text-zinc-400 mb-8 text-lg">{t.success.desc}</p>
        <button onClick={() => setIsSubmitted(false)} className="bg-zinc-800 text-white px-8 py-4 rounded-xl font-bold border border-zinc-700 hover:border-amber-500 transition-colors uppercase tracking-widest text-xs">{t.success.another}</button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={sectionRef}>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="relative">
          <h2 className="text-amber-500 font-display font-bold uppercase tracking-[0.3em] text-sm mb-2">{t.subtitle}</h2>
          <h3 className="text-4xl md:text-6xl font-display font-bold text-white mb-8 italic uppercase tracking-tighter">{t.title} <span className="text-gradient">{t.titleAccent}</span></h3>
          <p className="text-zinc-400 text-lg mb-8 leading-relaxed max-w-lg">{t.description}</p>
          
          <div className="flex items-start gap-4 mb-12">
            <div className="w-12 h-12 rounded-xl bg-zinc-900 flex items-center justify-center border border-zinc-800 text-amber-500 shadow-lg">🎫</div>
            <div>
              <h4 className="text-white font-bold uppercase tracking-tight">{t.freeEntry}</h4>
              <p className="text-zinc-500 text-sm">{t.freeEntryDesc}</p>
            </div>
          </div>

          {/* Interactive Speedometer Gauge */}
          <div className="relative w-full max-w-sm mx-auto lg:mx-0 py-8">
            <svg viewBox="0 0 200 120" className="w-full drop-shadow-[0_0_25px_rgba(251,191,36,0.1)]">
              {/* Background Arc */}
              <path 
                d="M 20 100 A 80 80 0 0 1 180 100" 
                fill="none" 
                stroke="#18181b" 
                strokeWidth="12" 
                strokeLinecap="round" 
              />
              {/* Progress Arc */}
              <path 
                d="M 20 100 A 80 80 0 0 1 180 100" 
                fill="none" 
                stroke="#f59e0b" 
                strokeWidth="12" 
                strokeLinecap="round" 
                strokeDasharray={`${percentage * 251.3} 251.3`}
                className="transition-all duration-300 ease-out"
              />
              {/* Labels */}
              <text x="20" y="115" className="fill-zinc-600 text-[8px] font-bold font-display">0</text>
              <text x="180" y="115" className="fill-zinc-600 text-[8px] font-bold font-display text-right" textAnchor="end">{targetRegistrations}+</text>
              
              {/* Needle fixed to rotate correctly from left to right */}
              <g transform={`rotate(${rotation}, 100, 100)`} className="transition-transform duration-300 ease-out">
                <line x1="100" y1="100" x2="30" y2="100" stroke="#fbbf24" strokeWidth="3" strokeLinecap="round" />
                <circle cx="100" cy="100" r="5" fill="#fbbf24" />
                <circle cx="100" cy="100" r="2" fill="black" />
              </g>

              {/* Counter Display inside Gauge */}
              <text x="100" y="90" className="fill-white text-3xl font-display font-black italic" textAnchor="middle">
                {displayCount.toLocaleString()}
              </text>
            </svg>
            <div className="text-center mt-2">
              <p className="text-zinc-500 text-[10px] uppercase tracking-[0.5em] font-black">{t.confirmedRiders}</p>
            </div>
          </div>
        </div>

        <div className="bg-zinc-900 p-8 md:p-12 rounded-[2.5rem] border border-zinc-800 shadow-2xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 bg-amber-500 text-black font-display font-bold transform rotate-12 translate-x-4 -translate-y-2 shadow-lg z-20 uppercase tracking-tighter text-sm italic">{t.limitedSlots}</div>
          
          {/* Subtle Glow Background */}
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-amber-500/5 rounded-full blur-[100px] pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-amber-500/5 rounded-full blur-[100px] pointer-events-none" />

          <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-zinc-500 text-[10px] font-black uppercase tracking-widest mb-2">{t.labels.name}</label>
                <input required type="text" className="w-full bg-black border border-zinc-800 rounded-xl px-4 py-4 text-white focus:border-amber-500 focus:ring-1 focus:ring-amber-500 outline-none transition-all placeholder:text-zinc-800" placeholder="Johnny Blaze" />
              </div>
              <div>
                <label className="block text-zinc-500 text-[10px] font-black uppercase tracking-widest mb-2">{t.labels.email}</label>
                <input required type="email" className="w-full bg-black border border-zinc-800 rounded-xl px-4 py-4 text-white focus:border-amber-500 focus:ring-1 focus:ring-amber-500 outline-none transition-all placeholder:text-zinc-800" placeholder="rider@example.com" />
              </div>
            </div>
            
            <div>
              <label className="block text-zinc-500 text-[10px] font-black uppercase tracking-widest mb-2">{t.labels.location}</label>
              <input required type="text" className="w-full bg-black border border-zinc-800 rounded-xl px-4 py-4 text-white focus:border-amber-500 focus:ring-1 focus:ring-amber-500 outline-none transition-all placeholder:text-zinc-800" placeholder="e.g. Kaunas, LT" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-zinc-500 text-[10px] font-black uppercase tracking-widest mb-2">{t.labels.bike}</label>
                <input type="text" className="w-full bg-black border border-zinc-800 rounded-xl px-4 py-4 text-white focus:border-amber-500 focus:ring-1 focus:ring-amber-500 outline-none transition-all placeholder:text-zinc-800" placeholder="e.g. Iron 883" />
              </div>
              <div>
                <label className="block text-zinc-500 text-[10px] font-black uppercase tracking-widest mb-2">{t.labels.group}</label>
                <select className="w-full bg-black border border-zinc-800 rounded-xl px-4 py-4 text-white cursor-pointer focus:border-amber-500 outline-none transition-all appearance-none">
                  <option value="1">{t.groups.solo}</option>
                  <option value="2">{t.groups.duo}</option>
                  <option value="3-5">{t.groups.small}</option>
                  <option value="5+">{t.groups.large}</option>
                </select>
              </div>
            </div>

            <button type="submit" className="w-full bg-amber-500 hover:bg-amber-400 text-black font-display font-black text-2xl py-6 rounded-2xl transition-all shadow-[0_10px_30px_rgba(245,158,11,0.3)] uppercase italic tracking-tighter hover:scale-[1.02] active:scale-95">
              {t.submit}
            </button>

            <div className="flex items-start gap-3 pt-2">
              <input type="checkbox" id="subscribe" className="mt-1 w-5 h-5 rounded border-zinc-800 bg-black text-amber-500 focus:ring-amber-500 cursor-pointer" />
              <label htmlFor="subscribe" className="text-zinc-600 text-[10px] uppercase font-bold tracking-widest leading-relaxed cursor-pointer select-none hover:text-zinc-400 transition-colors">
                {t.labels.subscribe}
              </label>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default RegistrationForm;
