import React from 'react';
import { translations } from '../translations';
import { CARS, PACKAGES } from '../constants';
import ServiceCards from '../components/ServiceCards';
import Hero from '../components/Hero';
import PromoSection from '../components/PromoSection';
import SearchBar from '../components/SearchBar';
import Reveal from '../components/Reveal';
import { ServiceType } from '../types';
import { Link, useNavigate } from 'react-router-dom';

interface HomeProps {
    lang: 'en' | 'ar';
}

const Home: React.FC<HomeProps> = ({ lang }) => {
    const t = translations[lang];
    const navigate = useNavigate();

    return (
        <div className="bg-white">
            <Hero lang={lang} />

            {/* Search Bar - Floating */}
            <div className="container mx-auto px-4 lg:px-20 -mt-10 relative z-20 mb-16">
                <Reveal delay={200} className="bg-white rounded-2xl shadow-xl shadow-blue-900/5 border border-slate-100 overflow-hidden">
                    <SearchBar lang={lang} onSearch={(type) => {
                        if (type === ServiceType.CAR_RENTAL) navigate('/cars');
                        if (type === ServiceType.LIMOUSINE) navigate('/limousine');
                        if (type === ServiceType.TRIP_PACKAGE) navigate('/packages');
                    }} />
                </Reveal>
            </div>

            <section className="py-16 bg-white">
                <Reveal className="container mx-auto px-4 lg:px-20 text-center mb-12">
                    <span className="text-blue-600 font-bold text-[10px] uppercase tracking-[0.2em] block mb-3">Discover Quality</span>
                    <h2 className="text-3xl lg:text-4xl font-black text-slate-900 mb-4 tracking-tight">{t.services.title}</h2>
                    <p className="text-slate-500 max-w-2xl mx-auto text-base font-medium leading-relaxed">
                        {t.services.desc}
                    </p>
                </Reveal>
                <Reveal delay={200}>
                    <ServiceCards lang={lang} onSelectService={(type) => {
                        if (type === ServiceType.CAR_RENTAL) navigate('/cars');
                        if (type === ServiceType.LIMOUSINE) navigate('/limousine');
                        if (type === ServiceType.TRIP_PACKAGE) navigate('/packages');
                    }} />
                </Reveal>
            </section>

            {/* Featured Packages Section */}
            <section className="py-16 bg-blue-50/50">
                <div className="container mx-auto px-4 lg:px-20">
                    <Reveal className="flex justify-between items-end mb-10 pb-4 border-b border-blue-100">
                        <div>
                            <h3 className="text-2xl font-black text-slate-900 mb-1">{t.services.tripPackages.title}</h3>
                            <p className="text-slate-500 text-sm">{t.services.tripPackages.desc}</p>
                        </div>
                        <Link to="/packages" className="hidden md:inline-flex items-center gap-2 text-blue-600 font-bold hover:text-blue-700 transition-colors uppercase tracking-widest text-[10px]">
                            {lang === 'ar' ? 'عرض الكل' : 'View All'}
                            <svg className={`w-3 h-3 ${lang === 'ar' ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                        </Link>
                    </Reveal>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {PACKAGES.slice(0, 3).map((pkg, index) => (
                            <Reveal key={pkg.id} delay={index * 100} className="group bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-lg hover:border-blue-200 transition-all duration-300">
                                <div className="h-48 relative overflow-hidden">
                                    <img src={pkg.image} alt={pkg.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                                    <div className="absolute top-3 left-3 bg-white/90 backdrop-blur px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider text-blue-900 shadow-sm">
                                        {pkg.duration}
                                    </div>
                                </div>
                                <div className="p-6">
                                    <h4 className="font-black text-lg text-slate-900 mb-2 truncate">{pkg.title}</h4>
                                    <div className="flex items-end justify-between mt-4 border-t border-slate-50 pt-4">
                                        <div>
                                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-0.5">{t.services.from}</span>
                                            <span className="text-xl font-black text-blue-600">${pkg.price}</span>
                                        </div>
                                        <Link to="/packages" className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 hover:bg-blue-600 hover:text-white transition-colors">
                                            <svg className={`w-3 h-3 ${lang === 'ar' ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
                                        </Link>
                                    </div>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Cars Section */}
            <section className="py-16 bg-white">
                <div className="container mx-auto px-4 lg:px-20">
                    <Reveal className="flex justify-between items-end mb-10 pb-4 border-b border-slate-100">
                        <div>
                            <h3 className="text-2xl font-black text-slate-900 mb-1">{t.services.carRental.title}</h3>
                            <p className="text-slate-500 text-sm">{t.services.carRental.desc}</p>
                        </div>
                        <Link to="/cars" className="hidden md:inline-flex items-center gap-2 text-blue-600 font-bold hover:text-blue-700 transition-colors uppercase tracking-widest text-[10px]">
                            {lang === 'ar' ? 'عرض الكل' : 'View All'}
                            <svg className={`w-3 h-3 ${lang === 'ar' ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                        </Link>
                    </Reveal>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                        {CARS.slice(0, 4).map((car, index) => (
                            <Reveal key={car.id} delay={index * 100} className="group bg-slate-50 rounded-2xl p-5 border border-slate-100 hover:border-blue-200 hover:bg-white hover:shadow-lg transition-all duration-300">
                                <div className="h-32 mb-4 overflow-hidden rounded-xl relative">
                                    <img src={car.image} alt={car.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 mix-blend-multiply" />
                                </div>
                                <h4 className="font-bold text-slate-900 mb-1 text-sm">{car.name}</h4>
                                <div className="text-[9px] uppercase font-bold text-slate-400 mb-4 tracking-wider">{car.type}</div>
                                <div className="flex justify-between items-center pt-3 border-t border-slate-100/50">
                                    <span className="text-base font-black text-blue-600">${car.pricePerDay}<span className="text-[9px] text-slate-400 font-normal uppercase ml-0.5">/{lang === 'ar' ? 'يوم' : 'day'}</span></span>
                                    <Link to="/cars" className="text-[9px] font-black uppercase text-slate-400 hover:text-blue-600 transition-colors">
                                        {t.services.book}
                                    </Link>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* Limo Section - Compact */}
            <section className="py-16 bg-white border-t border-slate-100">
                <div className="container mx-auto px-4 lg:px-20">
                    <Reveal className="bg-blue-600 rounded-3xl overflow-hidden flex flex-col lg:flex-row text-white">
                        <div className="lg:w-1/2 p-10 lg:p-16 flex flex-col justify-center">
                            <span className="text-blue-200 text-[10px] font-black uppercase tracking-[0.2em] mb-4 block">Premium Service</span>
                            <h3 className="text-3xl lg:text-5xl font-black mb-6 tracking-tight leading-none">{t.services.limoService.title}</h3>
                            <p className="text-blue-100/90 text-sm lg:text-base mb-8 leading-relaxed max-w-md">
                                {t.services.limoService.desc}
                            </p>
                            <Link to="/limousine" className="inline-block px-8 py-4 bg-white text-blue-600 font-black rounded-xl hover:bg-blue-50 transition-colors uppercase tracking-widest text-xs w-fit shadow-xl">
                                {t.services.book}
                            </Link>
                        </div>
                        <div className="lg:w-1/2 relative bg-blue-700 min-h-[300px]">
                            <img src="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=1200" className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-50" />
                        </div>
                    </Reveal>
                </div>
            </section>

            <Reveal>
                <PromoSection lang={lang} onExplore={() => navigate('/packages')} />
            </Reveal>
        </div>
    );
};

export default Home;
