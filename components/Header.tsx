import React from 'react';
import { translations } from '../translations';
import { Link } from 'react-router-dom';

interface HeaderProps {
  lang: 'en' | 'ar';
  setLang: (l: 'en' | 'ar') => void;
}

const Header: React.FC<HeaderProps> = ({ lang, setLang }) => {
  const t = translations[lang];
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-blue-100 shadow-sm h-16 flex items-center">
      <div className="container mx-auto px-4 lg:px-20 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link to="/" className="w-8 h-8 bg-blue-600 flex items-center justify-center text-white shadow-sm hover:bg-blue-700 transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
          </Link>
          <Link to="/" className="text-blue-900 font-black text-lg tracking-tighter uppercase">{t.brand}</Link>
        </div>

        <nav className="hidden md:flex items-center gap-8">
          <Link to="/" className="text-xs font-bold uppercase tracking-widest text-slate-500 hover:text-blue-600 transition-colors">{t.nav.home}</Link>
          <Link to="/packages" className="text-xs font-bold uppercase tracking-widest text-slate-500 hover:text-blue-600 transition-colors">{t.nav.services}</Link>
          <button onClick={() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' })} className="text-xs font-bold uppercase tracking-widest text-slate-500 hover:text-blue-600 transition-colors">{t.nav.contact}</button>
        </nav>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
            className="px-3 py-1.5 text-[10px] font-black uppercase text-blue-600 border border-blue-100 bg-blue-50 hover:bg-blue-100 transition-colors"
          >
            {lang === 'en' ? 'العربية' : 'English'}
          </button>
          <Link to="/packages" className="px-5 py-2 bg-blue-600 text-white text-[10px] font-black uppercase tracking-widest hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/20 hidden sm:block">
            {t.services.book}
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
