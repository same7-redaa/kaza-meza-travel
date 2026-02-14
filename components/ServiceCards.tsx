import React from 'react';
import { ServiceType } from '../types';
import { translations } from '../translations';
import { Link } from 'react-router-dom';
import Reveal from './Reveal';

interface ServiceCardsProps {
  lang: 'en' | 'ar';
  onSelectService: (type: ServiceType) => void;
}

const ServiceCards: React.FC<ServiceCardsProps> = ({ lang, onSelectService }) => {
  const t = translations[lang].services;

  const services = [
    {
      type: ServiceType.CAR_RENTAL,
      title: t.carRental.title,
      desc: t.carRental.desc,
      price: t.carRental.price,
      image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=800',
      link: '/cars'
    },
    {
      type: ServiceType.LIMOUSINE,
      title: t.limoService.title,
      desc: t.limoService.desc,
      price: t.limoService.price,
      image: 'https://images.unsplash.com/photo-1566367308726-22bd188b4886?auto=format&fit=crop&q=80&w=800',
      link: '/limousine'
    },
    {
      type: ServiceType.TRIP_PACKAGE,
      title: t.tripPackages.title,
      desc: t.tripPackages.desc,
      price: t.tripPackages.price,
      image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&q=80&w=800',
      link: '/packages'
    }
  ];

  return (
    <div className="container mx-auto px-4 lg:px-20 grid grid-cols-1 md:grid-cols-3 gap-8">
      {services.map((s, idx) => (
        <Reveal
          key={idx}
          delay={idx * 150}
          className="group bg-white rounded-2xl p-6 border border-slate-100 shadow-sm hover:shadow-xl hover:border-blue-100 transition-all duration-300 flex flex-col items-center text-center"
        >
          <div className="w-20 h-20 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 mb-6 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
            {idx === 0 && <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" /></svg>}
            {idx === 1 && <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>}
            {idx === 2 && <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064" /></svg>}
          </div>

          <h3 className="text-xl font-black text-slate-900 mb-3 uppercase tracking-tight">{s.title}</h3>
          <p className="text-slate-500 mb-6 text-sm leading-relaxed font-medium">{s.desc}</p>

          <div className="mt-auto pt-6 border-t border-slate-50 w-full">
            <span className="block text-blue-600 font-black text-lg mb-4">{s.price}</span>
            <Link
              to={s.link}
              className="inline-flex w-full items-center justify-center py-3 bg-white border-2 border-slate-100 text-slate-600 font-bold text-xs uppercase tracking-widest hover:border-blue-600 hover:text-blue-600 transition-all rounded-xl"
            >
              {t.book}
            </Link>
          </div>
        </Reveal>
      ))}
    </div>
  );
};

export default ServiceCards;
