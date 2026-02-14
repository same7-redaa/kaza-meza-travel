
import React from 'react';
import { translations } from '../translations';

interface PromoSectionProps {
  lang: 'en' | 'ar';
  onExplore: () => void;
}

const PromoSection: React.FC<PromoSectionProps> = ({ lang, onExplore }) => {
  const t = translations[lang];
  return (
    <section className="py-24 relative overflow-hidden group">
      <div
        className="absolute inset-0 z-0 transition-transform duration-1000 group-hover:scale-105"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&q=80&w=2000")',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      />
      {/* High Contrast Geometric Overlay */}
      <div className="absolute inset-0 z-10 bg-blue-600/60 mix-blend-multiply" />
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-blue-900 to-transparent" />

      <div className="container mx-auto px-4 lg:px-20 relative z-20 text-center text-white animate-fadeIn">
        <h2 className="text-6xl lg:text-[6rem] font-black mb-12 leading-none tracking-tighter uppercase">
          Ready to Start Your <br />
          <span className="bg-white text-blue-900 px-6 inline-block transform -skew-x-12">Next Adventure?</span>
        </h2>
        <button
          onClick={onExplore}
          className="bg-white text-blue-900 px-20 py-7 rounded-none font-black text-2xl hover:bg-blue-50 transition-all shadow-[10px_10px_0px_#1e3a8a] active:translate-x-1 active:translate-y-1 active:shadow-none uppercase tracking-[0.2em]"
        >
          {lang === 'ar' ? 'اكتشف العروض دلوقتي' : 'Explore Packages Now'}
        </button>
      </div>
    </section>
  );
};

export default PromoSection;
