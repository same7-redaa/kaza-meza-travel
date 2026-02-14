import React from 'react';
import { translations } from '../translations';
import { Link } from 'react-router-dom';
import Reveal from './Reveal';

interface HeroProps {
  lang: 'en' | 'ar';
}

const Hero: React.FC<HeroProps> = ({ lang }) => {
  const t = translations[lang].hero;
  return (
    <section className="relative pt-32 pb-16 lg:pt-40 lg:pb-24 overflow-hidden bg-slate-50">

      {/* Abstract Background Shapes */}
      <div className="absolute top-0 inset-x-0 h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -right-[10%] w-[700px] h-[700px] rounded-full bg-blue-100/40 blur-3xl"></div>
        <div className="absolute -bottom-[20%] -left-[10%] w-[600px] h-[600px] rounded-full bg-indigo-100/40 blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 lg:px-20 relative z-10">
        <div className="flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-20">

          {/* Text Content - Right Side (in RTL) */}
          <div className="flex-1 flex flex-col items-start text-start">
            <Reveal>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-blue-100 shadow-sm text-blue-600 text-[10px] font-black uppercase tracking-[0.2em] mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-pulse"></span>
                {t.badge}
              </div>
            </Reveal>

            <Reveal delay={100}>
              <h1 className="text-4xl lg:text-5xl font-black text-slate-900 mb-6 tracking-tight leading-[1.3]">
                {t.title1} <span className="text-blue-600 relative inline-block">
                  {t.title2}
                  <svg className="absolute w-full h-2 -bottom-0.5 left-0 text-blue-200 -z-10" viewBox="0 0 100 10" preserveAspectRatio="none"><path d="M0 5 Q 50 10 100 5 L 100 0 Q 50 5 0 0 Z" fill="currentColor" /></svg>
                </span> <br />{t.title3}
              </h1>
            </Reveal>

            <Reveal delay={200}>
              <p className="text-base text-slate-500 mb-8 max-w-lg leading-relaxed font-medium">
                {t.desc}
              </p>
            </Reveal>

            <Reveal delay={300}>
              <div className="flex flex-wrap gap-4">
                <Link to="/packages" className="px-8 py-4 bg-slate-900 text-white font-black text-xs uppercase tracking-widest hover:bg-black transition-all shadow-xl shadow-slate-900/10 active:scale-95 flex items-center justify-center gap-2 rounded-xl group">
                  {t.cta}
                  <svg className={`w-4 h-4 transition-transform group-hover:translate-x-1 ${lang === 'ar' ? 'rotate-180 group-hover:-translate-x-1' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                </Link>
                <Link to="/cars" className="px-8 py-4 bg-white text-slate-900 border border-slate-200 font-black text-xs uppercase tracking-widest hover:border-slate-900 hover:text-slate-900 transition-all active:scale-95 flex items-center justify-center rounded-xl shadow-sm hover:shadow-md">
                  {translations[lang].services.carRental.title}
                </Link>
              </div>
            </Reveal>

            {/* Trust Indicators */}
            <Reveal delay={400} className="mt-12 pt-8 border-t border-slate-200 w-full flex gap-8">
              <div>
                <div className="text-2xl font-black text-slate-900">10k+</div>
                <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Happy Clients</div>
              </div>
              <div>
                <div className="text-2xl font-black text-slate-900">150+</div>
                <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Destinations</div>
              </div>
              <div>
                <div className="text-2xl font-black text-slate-900">4.9</div>
                <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Review Rate</div>
              </div>
            </Reveal>
          </div>

          {/* Hero Image - distinctive style */}
          <div className="flex-1 relative w-full max-w-lg lg:max-w-none">
            <Reveal delay={200} className="relative z-10">
              <div className="relative aspect-[4/5] lg:aspect-square">
                <div className="absolute inset-0 bg-slate-900 rounded-[2.5rem] rotate-6 opacity-5 translate-x-4 translate-y-4"></div>
                <img
                  src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                  alt="Travel"
                  className="relative w-full h-full object-cover rounded-[2.5rem] shadow-2xl"
                />

                {/* Floating Card */}
                <div className="absolute -bottom-8 -left-8 bg-white p-4 rounded-2xl shadow-xl border border-slate-100 max-w-[200px] animate-bounce" style={{ animationDuration: '3s' }}>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                    </div>
                    <div>
                      <div className="text-xs font-black text-slate-900">Top Locations</div>
                      <div className="text-[10px] text-slate-400 font-bold">Explore Now</div>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
