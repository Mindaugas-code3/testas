
import React from 'react';
import { ViewType, Language } from '../types';
import { translations } from '../translations';

interface FooterProps {
  language: Language;
  onNavigate: (view: ViewType, sectionId?: string) => void;
}

const Footer: React.FC<FooterProps> = ({ language, onNavigate }) => {
  const t = translations[language].footer;
  const navT = translations[language].nav;

  return (
    <footer id="contact" className="bg-black border-t border-zinc-900 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <button onClick={() => onNavigate('landing', 'home')} className="font-accent text-4xl text-amber-500 mb-6 block hover:scale-105 transition-transform text-left">
              BEACH BIKE FEST <span className="text-white">2026</span>
            </button>
            <p className="text-zinc-500 max-w-md mb-8">{t.desc}</p>
            <div>
              <h4 className="text-white font-bold uppercase tracking-widest text-[10px] mb-4">{t.follow}</h4>
              <div className="flex gap-4">
                <a href="https://www.facebook.com/p/Beach-Bike-Fest-Palanga-100063487362593/" target="_blank" className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center border border-zinc-800 text-zinc-400 hover:text-amber-500 transition-all font-bold text-xs">FB</a>
                <a href="https://www.instagram.com/beachbikefestpalanga/" target="_blank" className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center border border-zinc-800 text-zinc-400 hover:text-amber-500 transition-all font-bold text-xs">IG</a>
              </div>
            </div>
          </div>
          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-sm mb-6">{t.links}</h4>
            <ul className="space-y-4 text-zinc-500">
              <li><button onClick={() => onNavigate('landing', 'about')} className="hover:text-amber-500 transition-colors text-left">{navT.about}</button></li>
              <li><button onClick={() => onNavigate('schedule')} className="hover:text-amber-500 transition-colors text-left">{navT.schedule}</button></li>
              <li><button onClick={() => onNavigate('landing', 'maps')} className="hover:text-amber-500 transition-colors text-left">{navT.location}</button></li>
              <li><button onClick={() => onNavigate('landing', 'register')} className="hover:text-amber-500 transition-colors text-left">{navT.register}</button></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-sm mb-6">{t.contact}</h4>
            <ul className="space-y-4 text-zinc-500">
              <li>📍 Palanga/Šventoji, LT</li>
              <li>📧 HdPalanga@gmail.com</li>
              <li className="pt-4"><button onClick={() => onNavigate('privacy')} className="hover:text-amber-500 transition-colors text-[10px] uppercase font-bold tracking-widest">{t.privacy}</button></li>
              <li><button onClick={() => onNavigate('terms')} className="hover:text-amber-500 transition-colors text-[10px] uppercase font-bold tracking-widest">{t.terms}</button></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-zinc-900 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-zinc-600 text-[10px] uppercase tracking-wider">
          <p>© 2026 Beach Bike Fest. {t.rights}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
