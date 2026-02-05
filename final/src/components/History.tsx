
import React, { useState } from 'react';
import { Language } from '../types';
import { translations } from '../translations';

interface HistoryProps {
  language: Language;
  onNavigate?: (view: 'landing' | 'schedule' | 'legend') => void;
}

const History: React.FC<HistoryProps> = ({ language, onNavigate }) => {
  const t = translations[language].history;
  const [activeIdx, setActiveIdx] = useState(0); 
  const [subIdx, setSubIdx] = useState(0);

  const imagesByYear: {[key: string]: string[]} = {
    '2016': ['https://i.imgur.com/ufFplxX.jpeg', 'https://i.imgur.com/6CiCtSx.jpeg'],
    '2019': ['https://i.imgur.com/iS3CsHK.jpeg', 'https://i.imgur.com/CaNtpdc.jpeg'],
    '2022': ['https://i.imgur.com/25AHvqr.jpeg', 'https://i.imgur.com/2N0Z7jN.jpeg'],
    '2023': ['https://i.imgur.com/2QZlqO7.jpeg', 'https://i.imgur.com/ILxuui8.jpeg'],
    '2025': ['https://i.imgur.com/BH3V7EI.jpeg', 'https://i.imgur.com/HpJcB78.jpeg'],
    '2026': ['https://i.imgur.com/gLxM3PB.jpeg', 'https://i.imgur.com/55XmrUk.jpeg'],
  };

  const handleYearChange = (idx: number) => {
    setActiveIdx(idx);
    setSubIdx(0);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="order-2 lg:order-1">
          <h2 className="text-amber-500 font-display font-bold uppercase tracking-[0.3em] text-sm mb-2">{t.subtitle}</h2>
          <h3 className="text-4xl md:text-6xl font-display font-bold text-white mb-8 italic uppercase tracking-tighter">{t.title} <span className="text-gradient">{t.titleAccent}</span></h3>
          <div className="relative border-l-2 border-zinc-800 ml-4 space-y-6 mb-10">
            {t.milestones.map((m, idx) => (
              <div key={m.year} className="relative pl-8 group">
                <div className={`absolute -left-[9px] top-4 w-4 h-4 rounded-full border-4 border-[#0a0a0a] transition-all duration-500 ${activeIdx === idx ? 'bg-amber-500 scale-125 shadow-[0_0_15px_rgba(251,191,36,0.6)]' : 'bg-zinc-700'}`} />
                <button onMouseEnter={() => handleYearChange(idx)} onClick={() => handleYearChange(idx)} className={`text-left transition-all duration-300 block w-full outline-none ${activeIdx === idx ? 'opacity-100' : 'opacity-30 hover:opacity-60'}`}>
                  <div className="flex items-baseline gap-4">
                    <span className={`font-bold font-display text-2xl md:text-4xl ${activeIdx === idx ? 'text-amber-500' : 'text-zinc-500'}`}>{m.year}</span>
                    <h4 className={`font-bold text-lg md:text-2xl ${activeIdx === idx ? 'text-white' : 'text-zinc-400'}`}>{m.event}</h4>
                  </div>
                </button>
                {activeIdx === idx && (
                  <div className="mt-4 space-y-4 animate-fade-in-left">
                    <p className="text-zinc-500 text-sm max-w-sm leading-relaxed">{m.detail}</p>
                    <div className="flex items-center gap-3">
                      {imagesByYear[m.year].map((img, sIdx) => (
                        <button key={sIdx} onClick={(e) => { e.stopPropagation(); setSubIdx(sIdx); }} className={`relative w-16 h-12 rounded-lg overflow-hidden border-2 transition-all ${subIdx === sIdx ? 'border-amber-500' : 'border-white/10 opacity-40 grayscale'}`}>
                          <img src={img} className="w-full h-full object-cover" alt="Preview" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
          <button onClick={() => onNavigate?.('legend')} className="flex items-center gap-3 bg-zinc-900 border border-zinc-800 px-8 py-4 rounded-xl text-amber-500 font-display font-bold text-lg hover:border-amber-500 transition-all shadow-xl backdrop-blur-sm">
            {t.exploreLegend}
          </button>
        </div>
        <div className="relative h-[500px] md:h-[700px] rounded-[2.5rem] bg-zinc-950 border border-zinc-800 shadow-2xl overflow-hidden order-1 lg:order-2">
           <img src={imagesByYear[t.milestones[activeIdx].year][subIdx]} className="w-full h-full object-cover transition-opacity duration-700" alt="History" />
           <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
           <div className="absolute bottom-10 right-10 bg-black/80 backdrop-blur-xl p-6 rounded-2xl border border-white/10 z-40">
              <p className="text-amber-500 font-bold font-display text-5xl leading-none">10<span className="text-xl">+</span></p>
              <p className="text-white/40 text-[9px] uppercase tracking-[0.4em] font-black mt-1">{t.heritage}</p>
           </div>
           <div className="absolute top-10 left-10 z-40"><div className="bg-amber-500 text-black px-5 py-2 rounded-full text-xs font-black font-display uppercase tracking-widest">{t.liveFeed}: {t.milestones[activeIdx].year}</div></div>
        </div>
      </div>
    </div>
  );
};

export default History;
