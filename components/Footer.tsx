import React from 'react';
import { translations } from '../translations';

interface FooterProps {
  lang: 'en' | 'ar';
}

const Footer: React.FC<FooterProps> = ({ lang }) => {
  const t = translations[lang];
  return (
    <footer className="bg-white text-slate-800 pt-16 pb-8 border-t-8 border-blue-600">
      <div className="container mx-auto px-4 lg:px-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mb-12">
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-none flex items-center justify-center shadow-lg">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064" /></svg>
            </div>
            <span className="text-blue-900 font-black text-2xl tracking-tighter uppercase">{t.brand}</span>
          </div>
          <p className="text-sm font-bold leading-relaxed max-w-xs text-slate-600 tracking-tight">
            {t.footer.about}
          </p>
        </div>

        <div>
          <h4 className="text-blue-900 font-black uppercase text-xs tracking-[0.3em] mb-6 border-b-4 border-blue-600 inline-block pb-1">{t.footer.nav}</h4>
          <ul className="space-y-4 font-black text-sm uppercase tracking-widest">
            <li><a href="#" className="hover:text-blue-600 transition-colors">Fleet</a></li>
            <li><a href="#" className="hover:text-blue-600 transition-colors">Packages</a></li>
            <li><a href="#" className="hover:text-blue-600 transition-colors">Limo</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-blue-900 font-black uppercase text-xs tracking-[0.3em] mb-6 border-b-4 border-blue-600 inline-block pb-1">{t.footer.contact}</h4>
          <ul className="space-y-6 font-black text-sm uppercase">
            <li className="flex gap-4 items-start">
              <svg className="w-5 h-5 text-blue-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /></svg>
              <span>Sky Tower, Floor 44, Downtown Dubai</span>
            </li>
            <li className="flex gap-4 items-center">
              <svg className="w-5 h-5 text-blue-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
              <span className="lowercase">support@kazameza.com</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="container mx-auto px-4 lg:px-20 pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">
        <p>&copy; {new Date().getFullYear()} {t.brand}. {t.footer.rights}</p>
        <div className="flex gap-6 mt-4 md:mt-0">
          <a href="#" className="hover:text-blue-600 transition-colors border-b border-transparent hover:border-blue-600 pb-1">{t.footer.privacy}</a>
          <a href="#" className="hover:text-blue-600 transition-colors border-b border-transparent hover:border-blue-600 pb-1">{t.footer.terms}</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
