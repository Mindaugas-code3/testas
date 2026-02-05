
import React, { useState } from 'react';
import { ViewType, Language } from '../types';
import { translations } from '../translations';

interface NavbarProps {
  activeSection: string;
  onNavigate: (view: ViewType, sectionId?: string) => void;
  language: Language;
  setLanguage: (lang: Language) => void;
}

const Navbar: React.FC<NavbarProps> = ({ activeSection, onNavigate, language, setLanguage }) => {
  const [isOpen, setIsOpen] = useState(false);
  const t = translations[language].nav;

  const navItems = [
    { label: t.home, view: 'landing', id: 'home' },
    { label: t.about, view: 'landing', id: 'about' },
    { label: t.history, view: 'landing', id: 'history' },
    { label: t.schedule, view: 'schedule', id: 'schedule-page' },
    { label: t.location, view: 'landing', id: 'maps' },
    { label: t.contacts, view: 'landing', id: 'contact' },
  ];

  const socialLinks = [
    { 
      name: 'Facebook', 
      url: 'https://www.facebook.com/p/Beach-Bike-Fest-Palanga-100063487362593/',
      icon: (
        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
          <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
        </svg>
      )
    },
    { 
      name: 'Instagram', 
      url: 'https://www.instagram.com/beachbikefestpalanga/',
      icon: (
        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
        </svg>
      )
    },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0">
            <button 
              onClick={() => onNavigate('landing', 'home')} 
              className="font-accent text-3xl text-amber-500 tracking-wider hover:scale-105 transition-transform"
            >
              BEACH BIKE FEST <span className="text-white">2026</span>
            </button>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-6">
              {navItems.map((item, idx) => (
                <React.Fragment key={item.label}>
                  <button
                    onClick={() => onNavigate(item.view as ViewType, item.id)}
                    className={`px-3 py-2 text-sm font-medium transition-colors ${
                      activeSection === item.id ? 'text-amber-500' : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </button>
                  {item.id === 'about' && (
                    <div className="flex items-center space-x-3 px-2">
                      {socialLinks.map((social) => (
                        <a
                          key={social.name}
                          href={social.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-7 h-7 rounded-full bg-zinc-900/50 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-amber-500 hover:border-amber-500/50 transition-all"
                        >
                          {social.icon}
                        </a>
                      ))}
                    </div>
                  )}
                </React.Fragment>
              ))}
              
              <div className="h-4 w-px bg-zinc-800 mx-2" />
              
              <div className="flex items-center gap-1">
                <button 
                  onClick={() => setLanguage('en')}
                  className={`text-[10px] font-black px-2 py-1 transition-all rounded ${language === 'en' ? 'bg-amber-500 text-black' : 'text-zinc-500 hover:text-white'}`}
                >
                  EN
                </button>
                <button 
                  onClick={() => setLanguage('lt')}
                  className={`text-[10px] font-black px-2 py-1 transition-all rounded ${language === 'lt' ? 'bg-amber-500 text-black' : 'text-zinc-500 hover:text-white'}`}
                >
                  LT
                </button>
              </div>

              <button
                onClick={() => onNavigate('landing', 'register')}
                className="bg-amber-500 text-black px-6 py-2 rounded-full font-bold uppercase tracking-tight hover:bg-amber-400 transition-all transform hover:scale-105 ml-4"
              >
                {t.register}
              </button>
            </div>
          </div>

          <div className="md:hidden flex items-center gap-4">
            <div className="flex items-center gap-1">
              <button onClick={() => setLanguage('en')} className={`text-[10px] p-1 ${language === 'en' ? 'text-amber-500' : 'text-zinc-600'}`}>EN</button>
              <span className="text-zinc-800">|</span>
              <button onClick={() => setLanguage('lt')} className={`text-[10px] p-1 ${language === 'lt' ? 'text-amber-500' : 'text-zinc-600'}`}>LT</button>
            </div>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-zinc-400 hover:text-white p-2"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /> : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-black border-b border-zinc-800">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => { onNavigate(item.view as ViewType, item.id); setIsOpen(false); }}
                className="block w-full text-left px-3 py-2 text-base font-medium text-zinc-400 hover:text-white"
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => { onNavigate('landing', 'register'); setIsOpen(false); }}
              className="block w-full text-left px-3 py-2 text-base font-bold text-amber-500 uppercase"
            >
              {t.register}
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
