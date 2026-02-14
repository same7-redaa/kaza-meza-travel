import React, { useState, useMemo, useEffect } from 'react';
import { CARS } from '../constants';
import { Car } from '../types';
import { translations } from '../translations';
import Reveal from './Reveal';

interface CarRentalProps {
  lang: 'en' | 'ar';
}

const CarRental: React.FC<CarRentalProps> = ({ lang }) => {
  const [selectedCar, setSelectedCar] = useState<Car>(CARS[0]);
  const [days, setDays] = useState(1);
  const [withDriver, setWithDriver] = useState(false);
  const [promoCode, setPromoCode] = useState('');
  const t = translations[lang].car;

  const DRIVER_COST = 50;
  const SECURITY_DEPOSIT = 300;

  const [pickupDate, setPickupDate] = useState('');
  const [pickupTime, setPickupTime] = useState('');
  const [returnDate, setReturnDate] = useState('');
  const [returnTime, setReturnTime] = useState('');
  const [location, setLocation] = useState('Cairo International Airport');

  // Date Logic Synching
  useEffect(() => {
    if (pickupDate && days > 0) {
      const start = new Date(pickupDate);
      const end = new Date(start);
      end.setDate(start.getDate() + days);
      setReturnDate(end.toISOString().split('T')[0]);
    }
  }, [pickupDate, days]);

  const handleReturnDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const date = e.target.value;
    setReturnDate(date);
    if (pickupDate && date) {
      const start = new Date(pickupDate);
      const end = new Date(date);
      const diffTime = Math.abs(end.getTime() - start.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      if (diffDays > 0) setDays(diffDays);
    }
  };

  const totalPrice = useMemo(() => {
    let base = selectedCar.pricePerDay * days;
    if (withDriver) base += DRIVER_COST * days;
    const discount = promoCode.toUpperCase() === 'KAZA10' ? base * 0.1 : 0;
    return (base - discount) + SECURITY_DEPOSIT;
  }, [selectedCar, days, withDriver, promoCode]);

  return (
    <Reveal className="flex flex-col gap-10 animate-fadeIn">

      {/* Search Section */}
      <div className="bg-white rounded-3xl shadow-xl border border-slate-100 p-6 lg:p-10">
        <h2 className="text-2xl font-black text-slate-900 mb-6 uppercase tracking-tight flex items-center gap-3">
          <span className="bg-blue-600 text-white w-8 h-8 rounded-lg flex items-center justify-center text-lg">1</span>
          {t.search}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Location */}
          <div className="space-y-2">
            <label className="text-[11px] font-black uppercase tracking-widest text-slate-400">{t.pickupLoc}</label>
            <div className="relative">
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 pl-10 text-sm font-bold text-slate-700 outline-none focus:border-blue-500 transition-colors"
              />
              <svg className={`w-5 h-5 text-slate-400 absolute top-3 ${lang === 'ar' ? 'right-3' : 'left-3'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
            </div>
          </div>

          {/* Pickup Date & Time */}
          <div className="space-y-2">
            <label className="text-[11px] font-black uppercase tracking-widest text-slate-400">{t.pickupDate}</label>
            <div className="flex gap-2">
              <input
                type="date"
                value={pickupDate}
                onChange={(e) => setPickupDate(e.target.value)}
                className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3 py-3 text-sm font-bold text-slate-700 outline-none focus:border-blue-500"
              />
              <input
                type="time"
                value={pickupTime}
                onChange={(e) => setPickupTime(e.target.value)}
                className="w-24 bg-slate-50 border border-slate-200 rounded-xl px-2 py-3 text-sm font-bold text-slate-700 outline-none focus:border-blue-500"
              />
            </div>
          </div>

          {/* Return Date & Time */}
          <div className="space-y-2">
            <label className="text-[11px] font-black uppercase tracking-widest text-slate-400">{t.dropoffDate}</label>
            <div className="flex gap-2">
              <input
                type="date"
                value={returnDate}
                onChange={handleReturnDateChange}
                className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3 py-3 text-sm font-bold text-slate-700 outline-none focus:border-blue-500"
              />
              <input
                type="time"
                value={returnTime}
                onChange={(e) => setReturnTime(e.target.value)}
                className="w-24 bg-slate-50 border border-slate-200 rounded-xl px-2 py-3 text-sm font-bold text-slate-700 outline-none focus:border-blue-500"
              />
            </div>
          </div>

          {/* Driver Toggle */}
          <div className="space-y-2">
            <label className="text-[11px] font-black uppercase tracking-widest text-slate-400">{t.driver}</label>
            <button
              onClick={() => setWithDriver(!withDriver)}
              className={`w-full py-3 px-4 rounded-xl border flex items-center justify-between transition-all ${withDriver ? 'bg-blue-50 border-blue-200 text-blue-700' : 'bg-slate-50 border-slate-200 text-slate-500'}`}
            >
              <span className="text-sm font-bold">{withDriver ? (lang === 'ar' ? 'نعم، مع سائق' : 'Yes, With Driver') : (lang === 'ar' ? 'لا، بدون سائق' : 'No, Self Drive')}</span>
              <div className={`w-10 h-6 rounded-full p-1 transition-colors ${withDriver ? 'bg-blue-500' : 'bg-slate-300'}`}>
                <div className={`w-4 h-4 bg-white rounded-full shadow-sm transform transition-transform ${withDriver ? (lang === 'ar' ? '-translate-x-4' : 'translate-x-4') : ''}`}></div>
              </div>
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">

        {/* Car Selection - Left/Main Side */}
        <div className="lg:col-span-2 bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">

          <div className="p-8">
            <h3 className="text-2xl font-black text-slate-900 mb-6 uppercase tracking-tight">{t.subtitle}</h3>

            {/* Horizontal Scroll for Cars */}
            <div className="flex overflow-x-auto gap-4 pb-6 mb-6 scrollbar-hide">
              {CARS.map((car) => (
                <button
                  key={car.id}
                  onClick={() => setSelectedCar(car)}
                  className={`min-w-[140px] p-4 rounded-2xl border text-center transition-all flex-shrink-0 ${selectedCar.id === car.id
                    ? 'border-blue-600 bg-blue-50 text-blue-700 shadow-md transform scale-105'
                    : 'border-slate-100 bg-white text-slate-500 hover:border-blue-200'
                    }`}
                >
                  <img src={car.image} alt={car.name} className="h-12 w-auto mx-auto mb-3 object-contain" />
                  <span className="block text-[10px] font-bold uppercase tracking-wider mb-1 opacity-70">{car.type}</span>
                  <span className="block font-black text-xs">{car.name}</span>
                </button>
              ))}
            </div>

            {/* Selected Car Details */}
            <div className="bg-slate-50 rounded-3xl p-8 border border-slate-100 relative group overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-blue-100/50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>

              <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
                <img src={selectedCar.image} alt={selectedCar.name} className="w-full md:w-1/2 object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-500" />
                <div className="flex-1 space-y-6">
                  <div>
                    <h3 className="text-3xl font-black text-slate-900 mb-2">{selectedCar.name}</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedCar.specs.map((spec, i) => (
                        <span key={i} className="px-3 py-1 bg-white border border-slate-200 rounded-lg text-[10px] font-bold text-slate-600 shadow-sm">{spec}</span>
                      ))}
                    </div>
                  </div>

                  <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm">
                    <div className="flex items-end gap-2">
                      <span className="text-4xl font-black text-blue-600">${selectedCar.pricePerDay}</span>
                      <span className="text-xs font-bold text-slate-400 uppercase mb-1.5">/ {lang === 'ar' ? 'يوم' : 'day'}</span>
                    </div>
                    <p className="text-[10px] text-slate-400 mt-2 font-medium">{t.insuranceDesc}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar - Summary & Notes */}
        <div className="space-y-6">

          {/* Payment Summary */}
          <div className="bg-white rounded-3xl shadow-xl border border-slate-100 p-8">
            <h3 className="text-sm font-black uppercase tracking-widest text-slate-400 mb-6 border-b border-slate-100 pb-4">{t.summary}</h3>

            <div className="space-y-4 mb-6">
              <div className="flex justify-between items-center bg-slate-50 p-3 rounded-xl border border-slate-100">
                <span className="text-xs font-bold text-slate-600">{t.days}</span>
                <div className="flex items-center gap-3">
                  <button onClick={() => setDays(Math.max(1, days - 1))} className="w-6 h-6 flex items-center justify-center bg-white rounded-full shadow-sm text-slate-500 hover:text-blue-600">-</button>
                  <span className="font-black text-slate-900 w-4 text-center">{days}</span>
                  <button onClick={() => setDays(days + 1)} className="w-6 h-6 flex items-center justify-center bg-white rounded-full shadow-sm text-slate-500 hover:text-blue-600">+</button>
                </div>
              </div>

              {/* Price Breakdown */}
              <div className="space-y-2 pt-2">
                <div className="flex justify-between text-xs font-bold text-slate-500">
                  <span>{lang === 'ar' ? 'سعر التأجير' : 'Rental Price'}</span>
                  <span>${selectedCar.pricePerDay * days}</span>
                </div>
                {withDriver && (
                  <div className="flex justify-between text-xs font-bold text-slate-500">
                    <span>{lang === 'ar' ? 'سائق' : 'Driver'}</span>
                    <span>${DRIVER_COST * days}</span>
                  </div>
                )}
                <div className="flex justify-between text-xs font-bold text-slate-800 pt-2 border-t border-slate-100">
                  <span>{t.insurance}</span>
                  <span>${SECURITY_DEPOSIT}</span>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-100">
              <div className="flex justify-between items-end mb-4">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{t.total}</span>
                <span className="text-3xl font-black text-blue-600">${totalPrice}</span>
              </div>
              <button className="w-full py-4 bg-blue-600 text-white rounded-xl font-black text-xs uppercase tracking-widest hover:bg-blue-700 shadow-lg shadow-blue-600/20 transition-all active:scale-[0.98]">
                {t.confirm}
              </button>
            </div>
          </div>

          {/* Terms & Notes Card */}
          <div className="bg-yellow-50 rounded-3xl border border-yellow-100 p-8">
            <h3 className="flex items-center gap-2 text-sm font-black uppercase tracking-widest text-yellow-700 mb-4">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
              {lang === 'ar' ? 'شروط هامة' : 'Important Notes'}
            </h3>
            <ul className="space-y-3">
              {[t.ageNote, t.depositNote, t.fuelNote].map((note, i) => (
                <li key={i} className="flex items-start gap-2 text-xs font-bold text-yellow-800/80 leading-relaxed">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-yellow-500 flex-shrink-0"></span>
                  {note}
                </li>
              ))}
            </ul>
          </div>

        </div>

      </div>
    </Reveal>
  );
};

export default CarRental;
