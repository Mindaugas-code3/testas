
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import History from './components/History';
import Maps from './components/Maps';
import Schedule from './components/Schedule';
import Sponsors from './components/Sponsors';
import RegistrationForm from './components/RegistrationForm';
import Footer from './components/Footer';
import { ViewType, Language } from './types';
import { translations } from './translations';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [currentView, setCurrentView] = useState<ViewType>('landing');
  const [language, setLanguage] = useState<Language>('en');

  const t = translations[language];

  useEffect(() => {
    if (currentView === 'landing') {
      const handleScroll = () => {
        const sections = ['home', 'about', 'history', 'maps', 'schedule', 'register', 'contact'];
        const scrollPos = window.scrollY + 100;

        for (const section of sections) {
          const element = document.getElementById(section);
          if (element && scrollPos >= element.offsetTop && scrollPos < element.offsetTop + element.offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      };

      window.addEventListener('scroll', handleScroll);
      return () => window.removeEventListener('scroll', handleScroll);
    }
  }, [currentView]);

  const handleNavigate = (view: ViewType, sectionId?: string) => {
    setCurrentView(view);
    if (view === 'landing' && sectionId) {
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        element?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const renderContent = () => {
    if (currentView === 'schedule') {
      return (
        <main className="pt-24 min-h-screen bg-zinc-950">
          <div className="max-w-7xl mx-auto px-4 py-12">
            <div className="mb-12">
              <button 
                onClick={() => handleNavigate('landing')}
                className="text-zinc-500 hover:text-amber-500 flex items-center gap-2 mb-8 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                {t.legend.back}
              </button>
              <h1 className="text-6xl font-accent text-white mb-4">{t.schedule.title} <span className="text-amber-500">{t.schedule.titleAccent}</span></h1>
              <p className="text-zinc-400 text-xl max-w-2xl">{t.schedule.subjectToChange}.</p>
            </div>
            <div className="bg-zinc-900/30 p-8 rounded-3xl border border-zinc-800">
              <Schedule language={language} />
            </div>
          </div>
        </main>
      );
    }

    if (currentView === 'legend') {
      return (
        <main className="pt-24 min-h-screen bg-zinc-950">
          <div className="relative h-[60vh] flex items-end justify-center overflow-hidden">
            <div className="absolute inset-0 bg-[url('https://i.imgur.com/1mKfi25.jpeg')] bg-cover bg-fixed bg-center">
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/60 to-transparent" />
            </div>
            <div className="relative z-10 max-w-4xl mx-auto px-4 pb-12 text-center">
              <button 
                onClick={() => handleNavigate('landing')}
                className="text-amber-500/80 hover:text-amber-500 flex items-center gap-2 mb-8 transition-colors uppercase tracking-[0.3em] font-black text-[10px] mx-auto"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                {t.legend.back}
              </button>
              <h1 className="text-5xl md:text-8xl font-accent text-white leading-none uppercase tracking-tighter italic">
                {t.legend.title} <span className="text-gradient">{t.legend.titleAccent}</span>
              </h1>
              <p className="text-zinc-400 mt-4 text-lg md:text-xl font-medium tracking-wide">{t.legend.subtitle}</p>
            </div>
          </div>

          <div className="max-w-3xl mx-auto px-4 py-20">
            <article className="prose prose-invert max-w-none text-zinc-400">
              <div className="mb-24">
                <h2 className="text-amber-500 font-display text-3xl font-black mb-6 flex items-center gap-4">
                  <span className="h-px bg-amber-500/30 flex-grow" />
                  {t.legend.sparkTitle}
                </h2>
                <p className="text-2xl text-white font-medium mb-8 leading-relaxed italic border-l-4 border-amber-500 pl-6">
                  {t.legend.sparkQuote}
                </p>
                <div className="space-y-6 text-lg leading-loose">
                  <p>{t.legend.sparkP1}</p>
                  <p>{t.legend.sparkP2}</p>
                </div>
              </div>

              <div className="mb-24">
                <h2 className="text-amber-500 font-display text-3xl font-black mb-6 flex items-center gap-4">
                  <span className="h-px bg-amber-500/30 flex-grow" />
                  {t.legend.riseTitle}
                </h2>
                <div className="bg-zinc-900/50 p-8 rounded-3xl border border-zinc-800 mb-8">
                   <p className="text-white text-3xl font-accent mb-4 tracking-tighter">{t.legend.riseQuote}</p>
                   <p className="leading-relaxed text-lg">{t.legend.riseP1}</p>
                </div>
                <p className="text-lg leading-loose">{t.legend.riseP2}</p>
              </div>

              <div className="mb-24 relative">
                <div className="absolute -inset-10 bg-amber-500/5 rounded-[3rem] blur-[100px] pointer-events-none" />
                <h2 className="text-red-500 font-display text-3xl font-black mb-6 flex items-center gap-4 relative z-10">
                  <span className="h-px bg-red-500/30 flex-grow" />
                  {t.legend.memoriamTitle}
                </h2>
                <p className="text-zinc-300 font-bold uppercase tracking-widest text-sm mb-4 relative z-10">{t.legend.memoriamSubtitle}</p>
                <div className="space-y-6 text-lg leading-loose relative z-10">
                  <p>{t.legend.memoriamP1}</p>
                  <p className="text-xl text-white italic py-8 border-y border-zinc-800 text-center">
                    {t.legend.memoriamQuote1}
                  </p>
                  <p>
                    {t.legend.memoriamQuote2.includes('ride') ? 'The answer came from the community itself. The bikers said: ' : 'Atsakymas atėjo iš pačios bendruomenės. Baikeriai sakė: '} 
                    <span className="text-amber-500 font-bold">{t.legend.memoriamQuote2}</span>
                  </p>
                  <p>{t.legend.memoriamP2}</p>
                </div>
              </div>

              <div className="mb-12">
                <h2 className="text-amber-500 font-display text-3xl font-black mb-6 flex items-center gap-4">
                  <span className="h-px bg-amber-500/30 flex-grow" />
                  {t.legend.jubileeTitle}
                </h2>
                <div className="space-y-6 text-lg leading-loose">
                  <p>{t.legend.jubileeP1}</p>
                  <p>{t.legend.jubileeP2}</p>
                </div>
              </div>

              <div className="relative mb-24 py-16 px-8 bg-zinc-900/40 rounded-3xl border border-white/5 overflow-hidden text-center">
                <div className="absolute top-0 left-0 p-8 opacity-5">
                   <span className="font-accent text-9xl text-amber-500 leading-none">"</span>
                </div>
                <p className="text-2xl md:text-3xl text-zinc-100 font-medium italic leading-relaxed max-w-2xl mx-auto mb-8 relative z-10">
                  {t.legend.finalQuote}
                </p>
                <div className="flex items-center justify-center gap-4 relative z-10">
                  <div className="h-px w-12 bg-amber-500/30" />
                  <p className="text-amber-500 font-display font-bold uppercase tracking-[0.4em] text-xs">Vaidas Šimaitis</p>
                  <div className="h-px w-12 bg-amber-500/30" />
                </div>
              </div>

              <div className="pt-2 border-t border-zinc-800 text-center">
                <button 
                  onClick={() => handleNavigate('landing', 'register')}
                  className="bg-amber-500 text-black px-12 py-6 rounded-2xl font-display font-bold text-3xl hover:bg-amber-400 hover:scale-105 transition-all shadow-2xl uppercase italic"
                >
                  {t.legend.cta}
                </button>
              </div>
            </article>
          </div>
        </main>
      );
    }

    if (currentView === 'privacy' || currentView === 'terms') {
      const isPrivacy = currentView === 'privacy';
      const content = isPrivacy ? t.privacy : t.terms;
      
      return (
        <main className="pt-24 min-h-screen bg-zinc-950">
          <div className="max-w-4xl mx-auto px-4 py-20">
            <button 
              onClick={() => handleNavigate('landing')}
              className="text-amber-500/80 hover:text-amber-500 flex items-center gap-2 mb-12 transition-colors uppercase tracking-[0.3em] font-black text-[10px]"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              {t.legend.back}
            </button>
            <h1 className="text-5xl font-display font-bold text-white mb-12 uppercase tracking-tighter">
              {isPrivacy ? t.footer.privacy : t.footer.terms}
            </h1>
            <div className="space-y-12">
              {content.sections.map((section, idx) => (
                <div key={idx} className="border-l-2 border-amber-500/30 pl-8">
                  <h2 className="text-2xl font-display font-bold text-amber-500 mb-4 uppercase">{section.title}</h2>
                  <p className="text-zinc-400 text-lg leading-relaxed">{section.content}</p>
                </div>
              ))}
            </div>
          </div>
        </main>
      );
    }

    if (currentView === 'sponsors') {
      const allSponsors = [
        { name: 'Palanga City', tier: t.sponsors.labels.host, desc: language === 'en' ? 'The heart of Lithuanian summer.' : 'Lietuvos vasaros širdis.', isFixed: true },
        { name: t.sponsors.labels.become, tier: t.sponsors.labels.available, desc: t.sponsors.labels.cta, isFixed: false },
        { name: t.sponsors.labels.become, tier: t.sponsors.labels.available, desc: t.sponsors.labels.cta, isFixed: false },
        { name: t.sponsors.labels.become, tier: t.sponsors.labels.available, desc: t.sponsors.labels.cta, isFixed: false },
        { name: t.sponsors.labels.become, tier: t.sponsors.labels.available, desc: t.sponsors.labels.cta, isFixed: false },
        { name: t.sponsors.labels.become, tier: t.sponsors.labels.available, desc: t.sponsors.labels.cta, isFixed: false },
        { name: t.sponsors.labels.become, tier: t.sponsors.labels.available, desc: t.sponsors.labels.cta, isFixed: false },
        { name: t.sponsors.labels.become, tier: t.sponsors.labels.available, desc: t.sponsors.labels.cta, isFixed: false }
      ];

      return (
        <main className="pt-24 min-h-screen bg-zinc-950">
          <div className="max-w-7xl mx-auto px-4 py-12">
            <button 
              onClick={() => handleNavigate('landing')}
              className="text-zinc-500 hover:text-amber-500 flex items-center gap-2 mb-12 transition-colors uppercase tracking-widest font-bold text-xs"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              {t.sponsors.returnBtn}
            </button>
            <h1 className="text-7xl font-accent text-white mb-4">{t.sponsors.title} <span className="text-amber-500">{t.sponsors.titleAccent}</span></h1>
            <p className="text-zinc-400 text-xl max-w-2xl mb-16">{t.sponsors.desc}</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {allSponsors.map((s, idx) => (
                <div key={idx} className={`group relative bg-zinc-900 p-8 rounded-3xl border border-zinc-800 transition-all overflow-hidden flex flex-col min-h-[300px] ${!s.isFixed ? 'hover:border-amber-500/50 cursor-pointer' : ''}`}>
                  <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                    <span className="text-4xl">{s.isFixed ? '🏙️' : '⚡'}</span>
                  </div>
                  <p className="text-amber-500 text-[10px] uppercase font-black tracking-widest mb-2">{s.tier}</p>
                  <h3 className={`text-2xl font-display font-bold text-white mb-4 group-hover:text-amber-400 transition-colors uppercase leading-tight ${!s.isFixed ? 'italic' : ''}`}>{s.name}</h3>
                  <p className="text-zinc-500 text-sm leading-relaxed mb-8">{s.desc}</p>
                  {!s.isFixed && (
                    <div className="mt-auto">
                      <a href="mailto:HdPalanga@gmail.com" className="inline-block w-full text-center py-4 bg-amber-500 text-black font-display font-black uppercase text-xs tracking-widest rounded-xl hover:bg-amber-400 transition-all shadow-xl">
                        {t.sponsors.partnerBtn}
                      </a>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </main>
      );
    }

    return (
      <main>
        <section id="home">
          <Hero language={language} onNavigate={handleNavigate} onExplore={() => handleNavigate('landing', 'about')} />
        </section>
        
        <section id="about" className="py-24 bg-mesh">
          <About language={language} onNavigate={handleNavigate} />
        </section>

        <section id="history" className="py-24 bg-[#0a0a0a] border-y border-zinc-800">
          <History language={language} onNavigate={handleNavigate} />
        </section>

        <section id="schedule" className="py-24 bg-[#111]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 text-center">
            <button 
              onClick={() => handleNavigate('schedule')}
              className="inline-flex items-center text-amber-500 hover:text-white transition-colors font-display font-bold text-xl uppercase tracking-widest group"
            >
              {t.about.viewSchedule}
              <svg className="ml-2 w-6 h-6 transform group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </button>
          </div>
          <Schedule language={language} />
        </section>

        <section id="maps" className="py-24 bg-[#0a0a0a]">
          <Maps language={language} />
        </section>

        <section id="register" className="py-24 bg-gradient-to-b from-[#0a0a0a] to-[#111]">
          <RegistrationForm language={language} />
        </section>

        <section id="sponsors" className="py-12 bg-black overflow-hidden">
          <Sponsors language={language} onNavigate={handleNavigate} />
        </section>
      </main>
    );
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] selection:bg-amber-400 selection:text-black scroll-smooth">
      <Navbar 
        activeSection={currentView === 'schedule' ? 'schedule-page' : activeSection} 
        onNavigate={handleNavigate}
        language={language}
        setLanguage={setLanguage}
      />
      
      {renderContent()}

      <Footer language={language} onNavigate={handleNavigate} />
    </div>
  );
};

export default App;
