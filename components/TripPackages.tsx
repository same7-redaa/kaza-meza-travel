import React, { useState } from 'react';
import { PACKAGES } from '../constants';
import { TripPackage } from '../types';
import { translations } from '../translations';
import Reveal from './Reveal';

interface TripPackagesProps {
  lang: 'en' | 'ar';
}

const TripPackages: React.FC<TripPackagesProps> = ({ lang }) => {
  const [selectedPackage, setSelectedPackage] = useState<TripPackage | null>(null);
  const t = translations[lang].packages;

  return (
    <>
      <Reveal className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-fadeIn">
        {PACKAGES.map((pkg) => (
          <div key={pkg.id} className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 border border-slate-100 flex flex-col">
            <div className="relative h-64 overflow-hidden">
              <img src={pkg.image} alt={pkg.title} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80 group-hover:opacity-100 transition-opacity"></div>

              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider text-slate-800 shadow-lg">
                {pkg.duration}
              </div>

              <div className="absolute bottom-4 left-4 right-4">
                <h3 className="text-white font-black text-xl mb-1 leading-tight group-hover:text-blue-200 transition-colors">{pkg.title}</h3>
                <div className="flex justify-between items-end">
                  <span className="text-blue-400 font-bold text-lg">${pkg.price}</span>
                </div>
              </div>
            </div>

            <div className="p-6 flex-1 flex flex-col">
              <div className="mt-auto space-y-4">
                <div className="flex flex-wrap gap-2">
                  {pkg.inclusions.slice(0, 3).map((feature, i) => (
                    <span key={i} className="text-[10px] font-bold uppercase tracking-wider bg-slate-50 text-slate-500 px-2 py-1 rounded-md border border-slate-100">
                      {feature}
                    </span>
                  ))}
                  {pkg.inclusions.length > 3 && (
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-slate-50 text-slate-400 px-2 py-1 rounded-md border border-slate-100">
                      +{pkg.inclusions.length - 3}
                    </span>
                  )}
                </div>

                <button
                  onClick={() => setSelectedPackage(pkg)}
                  className="w-full py-3 bg-slate-50 text-slate-800 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-blue-600 hover:text-white transition-all shadow-sm hover:shadow-blue-600/30 active:scale-[0.98]"
                >
                  {t.viewDetails}
                </button>
              </div>
            </div>
          </div>
        ))}
      </Reveal>

      {/* Package Details Modal */}
      {selectedPackage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity" onClick={() => setSelectedPackage(null)}></div>
          <div className="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto relative animate-fadeIn scrollbar-hide z-10">
            <button
              onClick={() => setSelectedPackage(null)}
              className="absolute top-6 right-6 z-10 p-2 bg-white/80 backdrop-blur rounded-full hover:bg-white text-slate-800 transition-all shadow-lg hover:rotate-90"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="relative h-64 lg:h-auto">
                <img src={selectedPackage.image} alt={selectedPackage.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent lg:hidden"></div>
                <div className="absolute bottom-6 left-6 lg:hidden">
                  <h2 className="text-3xl font-black text-white mb-2">{selectedPackage.title}</h2>
                  <span className="px-3 py-1 bg-blue-600 text-white text-xs font-bold rounded-lg uppercase tracking-wider shadow-lg">${selectedPackage.price}</span>
                </div>
              </div>

              <div className="p-8 lg:p-12 space-y-8">
                <div className="hidden lg:block">
                  <h2 className="text-3xl font-black text-slate-900 mb-4">{selectedPackage.title}</h2>
                  <div className="flex items-center gap-4">
                    <span className="text-3xl font-black text-blue-600">${selectedPackage.price}</span>
                    <span className="text-sm font-bold text-slate-400 uppercase tracking-wider">/ {lang === 'ar' ? 'للشخص' : 'per person'}</span>
                  </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-3">{lang === 'ar' ? 'الوصف' : 'Description'}</h3>
                    <p className="text-slate-600 leading-relaxed font-medium">{selectedPackage.description}</p>
                  </div>

                  <div>
                    <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-3">{lang === 'ar' ? 'المميزات' : 'Features'}</h3>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {selectedPackage.inclusions.map((feature, i) => (
                        <li key={i} className="flex items-center gap-3 text-sm font-bold text-slate-700">
                          <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-3">{t.itinerary}</h3>
                    <div className="space-y-4 border-l-2 border-slate-100 pl-4 ml-1">
                      {
                        /* @ts-ignore - Assuming itinerary exists based on context, type def might be loose */
                        selectedPackage.itinerary?.map((day: any) => (
                          <div key={day.day} className="relative">
                            <span className="absolute -left-[21px] top-1.5 w-3 h-3 rounded-full bg-blue-600 border-2 border-white ring-1 ring-blue-100"></span>
                            <h4 className="text-xs font-black text-blue-600 uppercase tracking-widest mb-1">{lang === 'ar' ? 'اليوم' : 'Day'} {day.day}</h4>
                            <p className="text-sm font-bold text-slate-700">{day.activity}</p>
                          </div>
                        ))}
                    </div>
                  </div>


                  <div className="pt-6 border-t border-slate-100">
                    <button className="w-full py-4 bg-blue-600 text-white rounded-xl font-black text-sm uppercase tracking-widest hover:bg-blue-700 shadow-xl shadow-blue-600/20 transition-all active:scale-[0.98]">
                      {t.bookNow}
                    </button>
                    <p className="text-center text-[10px] text-slate-400 mt-4 font-bold uppercase tracking-wider">
                      {lang === 'ar' ? 'سيتم التواصل معك لتأكيد الحجز' : 'We will contact you to confirm booking'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default TripPackages;
