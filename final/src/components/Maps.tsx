
import React from 'react';
import { Language } from '../types';
import { translations } from '../translations';

interface MapsProps {
  language: Language;
}

const Maps: React.FC<MapsProps> = ({ language }) => {
  const t = translations[language].maps;
  const paradeRouteUrl = "https://maps.app.goo.gl/YDrPkPgFYiUAMtDL8";

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col lg:flex-row gap-16 items-center">
        <div className="lg:w-1/3">
          <h2 className="text-amber-500 font-display font-bold uppercase tracking-widest text-sm mb-2">{t.subtitle}</h2>
          <h3 className="text-5xl font-display font-bold text-white mb-6 leading-tight">{t.title} <br /><span className="text-gradient">{t.titleAccent}</span></h3>
          <p className="text-zinc-400 mb-8">{t.description}</p>
          <div className="space-y-4">
            <div className="p-4 bg-zinc-900/50 rounded-xl border border-zinc-800">
              <h4 className="text-amber-500 font-bold mb-1">{t.labels.hub}</h4>
              <p className="text-zinc-500 text-sm">{t.labels.hubDesc}</p>
            </div>
            <div className="p-4 bg-zinc-900/50 rounded-xl border border-zinc-800">
              <h4 className="text-amber-500 font-bold mb-1">{t.labels.uostas13}</h4>
              <p className="text-zinc-500 text-sm">{t.labels.uostas13Desc}</p>
            </div>
            <div className="p-4 bg-zinc-900/50 rounded-xl border border-zinc-800">
              <h4 className="text-amber-500 font-bold mb-1">{t.labels.city}</h4>
              <p className="text-zinc-500 text-sm">{t.labels.cityDesc}</p>
            </div>
          </div>
        </div>
        <div className="lg:w-2/3 w-full h-[600px] relative rounded-3xl overflow-hidden shadow-2xl border border-zinc-800 bg-zinc-900 flex items-center justify-center">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=2000')] bg-cover opacity-30 grayscale" />
          <div className="relative z-10 text-center w-full max-w-md px-4">
            <div className="p-8 bg-black/80 backdrop-blur-2xl border border-amber-500/40 rounded-[2rem] shadow-2xl">
              <div className="w-16 h-16 bg-amber-500 rounded-full flex items-center justify-center mx-auto mb-6 text-3xl">📍</div>
              <h4 className="text-white font-display text-2xl font-bold mb-2">Šventosios Jūrų Uostas</h4>
              <p className="text-zinc-400 text-sm mb-8">Prieplaukos g. 28, Šventoji<br />56.0278° N, 21.0772° E</p>
              <div className="flex flex-col gap-4">
                <a href="https://www.google.com/maps/search/Šventoji+uostas" target="_blank" className="w-full py-4 bg-amber-500 text-black font-display font-black text-lg rounded-xl shadow-xl flex items-center justify-center gap-2">{t.openMaps}</a>
                <a href={paradeRouteUrl} target="_blank" className="w-full py-3 bg-zinc-800 text-amber-500 border border-zinc-700 font-display font-bold text-sm rounded-xl hover:text-white transition-all flex items-center justify-center gap-2">{t.viewParade}</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Maps;
