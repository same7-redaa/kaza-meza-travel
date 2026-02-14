import React, { useState } from 'react';
import { ServiceType } from '../types';
import { translations } from '../translations';

interface SearchBarProps {
  lang: 'en' | 'ar';
  onSearch: (type: ServiceType) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ lang, onSearch }) => {
  const [service, setService] = useState<ServiceType>(ServiceType.TRIP_PACKAGE);
  const t = translations[lang].search;

  return (
    <div className="bg-white p-4 lg:p-0 rounded-none shadow-sm border border-slate-200 flex flex-col lg:flex-row items-stretch animate-fadeIn transition-all hover:border-blue-500 hover:shadow-lg">
      <div className="flex-1 w-full grid grid-cols-1 md:grid-cols-3">
        {/* Destination */}
        <div className="relative group border-b lg:border-b-0 lg:border-r border-slate-100 p-6">
          <label className="text-[9px] font-black text-blue-600 uppercase tracking-[0.2em] mb-2 block">{t.dest}</label>
          <div className="flex items-center">
            <input type="text" placeholder={t.destPlace} className="bg-transparent border-none outline-none w-full text-slate-800 placeholder-slate-300 font-black text-sm uppercase tracking-wide" />
          </div>
        </div>

        {/* Dates */}
        <div className="relative group border-b lg:border-b-0 lg:border-r border-slate-100 p-6">
          <label className="text-[9px] font-black text-blue-600 uppercase tracking-[0.2em] mb-2 block">{t.dates}</label>
          <div className="flex items-center">
            <input type="text" placeholder={t.datesPlace} className="bg-transparent border-none outline-none w-full text-slate-800 placeholder-slate-300 font-black text-sm uppercase tracking-wide" onFocus={(e) => e.target.type = 'date'} onBlur={(e) => { if (!e.target.value) e.target.type = 'text'; }} />
          </div>
        </div>

        {/* Service Type */}
        <div className="relative group p-6">
          <label className="text-[9px] font-black text-blue-600 uppercase tracking-[0.2em] mb-2 block">{t.service}</label>
          <div className="flex items-center">
            <select
              className="bg-transparent border-none outline-none w-full text-slate-800 appearance-none font-black text-sm uppercase cursor-pointer tracking-wide"
              value={service}
              onChange={(e) => setService(e.target.value as ServiceType)}
            >
              <option value={ServiceType.TRIP_PACKAGE}>{t.packages}</option>
              <option value={ServiceType.CAR_RENTAL}>{t.cars}</option>
              <option value={ServiceType.LIMOUSINE}>{t.limo}</option>
            </select>
          </div>
        </div>
      </div>

      <button
        onClick={() => onSearch(service)}
        className="bg-blue-600 text-white px-10 py-6 rounded-none font-black text-sm hover:bg-slate-900 transition-all active:scale-[0.98] flex items-center justify-center gap-2 uppercase tracking-[0.2em]"
      >
        {t.btn}
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
      </button>
    </div>
  );
};

export default SearchBar;
