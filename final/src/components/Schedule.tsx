
import React, { useState } from 'react';
import { Language } from '../types';
import { translations } from '../translations';

interface ScheduleProps {
  language: Language;
}

const Schedule: React.FC<ScheduleProps> = ({ language }) => {
  const [activeDay, setActiveDay] = useState(0);
  const t = translations[language].schedule;

  const eventsByDay = [
    [
      { time: '20:00', activity: 'Spektras', location: 'Šventoji Port Stage' },
      { time: '21:00', activity: 'X Factor Superfinalists: Viltė, Atėnė, Vytautė', location: 'Šventoji Port Stage' },
      { time: '22:15', activity: 'Kartu', location: 'Šventoji Port Stage' },
    ],
    [
      { time: '19:00', activity: 'Spurr', location: 'Šventoji Port Stage' },
      { time: '20:00', activity: 'Hog Band', location: 'Šventoji Port Stage' },
      { time: '21:00', activity: 'Rebelheart', location: 'Šventoji Port Stage' },
      { time: '22:00', activity: 'Baltasis Kiras', location: 'Šventoji Port Stage' },
      { time: '23:00', activity: 'AC/DC Show & Laser Night', location: 'Šventoji Port Stage' },
    ],
    [
      { time: '15:00', activity: t.activities.parade, location: 'Šventoji - Palanga - Šventoji' },
      { time: '15:00', activity: t.activities.competitions, location: 'Šventoji Port Stage' },
      { time: '16:00', activity: 'Garma', location: 'Šventoji Port Stage' },
      { time: '19:00', activity: t.activities.awards, location: 'Šventoji Port Stage' },
      { time: '20:00', activity: 'Poliarizuoti Stiklai', location: 'Šventoji Port Stage' },
      { time: '22:00', activity: 'Antikvariniai Kašpirovskio dantys', location: 'Šventoji Port Stage' },
      { time: '23:15', activity: 'Hiperbolė Legends with Huge Soul & Laser FX', location: 'Šventoji Port Stage' },
    ],
    [
      { time: '10:00', activity: t.activities.breakfast, location: 'Šventoji Port Stage' },
      { time: '14:00', activity: t.activities.closing, location: 'Šventoji Port Stage' },
    ],
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-amber-500 font-display font-bold uppercase tracking-[0.4em] text-sm mb-2">{t.subtitle}</h2>
        <h3 className="text-5xl md:text-7xl font-display font-bold text-white mb-6 italic uppercase tracking-tighter">{t.title} <span className="text-gradient">{t.titleAccent}</span></h3>
      </div>
      <div className="flex flex-wrap justify-center gap-3 mb-16">
        {t.days.map((day, idx) => (
          <button key={idx} onClick={() => setActiveDay(idx)} className={`group flex flex-col items-center px-6 py-4 rounded-2xl transition-all border-2 ${activeDay === idx ? 'bg-amber-500 border-amber-500 text-black' : 'bg-zinc-900 border-zinc-800 text-zinc-500'}`}>
            <span className={`text-[10px] uppercase font-black mb-1 ${activeDay === idx ? 'text-black/60' : 'text-amber-500'}`}>{day.label}</span>
            <span className={`font-display font-bold text-lg ${activeDay === idx ? 'text-black' : 'text-white'}`}>{day.date.split(',')[0]}</span>
            <span className="text-[10px] opacity-60 font-medium">{day.date.split(',')[1]}</span>
          </button>
        ))}
      </div>
      <div className="max-w-4xl mx-auto space-y-4">
        {eventsByDay[activeDay].map((event, idx) => (
          <div key={idx} className="group relative flex flex-col md:flex-row items-center bg-zinc-900/30 p-6 rounded-3xl border border-zinc-800/50 hover:border-amber-500/30 transition-all gap-6">
            <div className="w-24 text-center"><span className="text-amber-500 font-display text-3xl font-bold">{event.time}</span></div>
            <div className="flex-grow text-center md:text-left">
              <h4 className="text-white text-xl md:text-2xl font-display font-bold mb-1 uppercase tracking-tight group-hover:text-amber-400 transition-colors">{event.activity}</h4>
              <p className="text-zinc-500 text-sm">{event.location}</p>
            </div>
            <button className="text-[10px] uppercase text-zinc-600 hover:text-amber-500 font-black px-5 py-2.5 bg-black rounded-full border border-zinc-800">{t.addToCalendar}</button>
          </div>
        ))}
      </div>
      <p className="text-center text-zinc-600 text-[10px] uppercase tracking-widest mt-12 font-bold animate-pulse">{t.subjectToChange}</p>
    </div>
  );
};

export default Schedule;
