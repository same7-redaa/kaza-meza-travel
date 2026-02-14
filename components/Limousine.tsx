import React, { useState } from 'react';
import { LIMO_OPTIONS } from '../constants';
import { LimoOption } from '../types';
import { translations } from '../translations';
import Reveal from './Reveal';

interface LimousineProps {
  lang: 'en' | 'ar';
}

const Limousine: React.FC<LimousineProps> = ({ lang }) => {
  const [step, setStep] = useState(1);
  const [selectedLimo, setSelectedLimo] = useState<LimoOption>(LIMO_OPTIONS[0]);
  const [formData, setFormData] = useState({
    from: '',
    to: '',
    serviceType: 'Arrival' as 'Arrival' | 'Departure' | 'Round Trip',
    date: '',
    time: '',
    returnDate: '',
    returnTime: '',
    fullName: '',
    email: '',
    phone: '',
    flightNum: '',
    bags: '1',
    meetGreet: false,
    companyName: '',
  });

  const t = translations[lang].limo;
  const finalPrice = formData.serviceType === 'Round Trip' ? selectedLimo.price * 1.8 : selectedLimo.price;

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  return (
    <Reveal className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden animate-fadeIn min-h-[600px] flex flex-col">

      {/* Header / Progress Bar */}
      <div className="bg-slate-50 border-b border-slate-100 p-6">
        <div className="flex justify-between items-center max-w-3xl mx-auto">
          <div className={`flex items-center gap-2 ${step >= 1 ? 'text-blue-600' : 'text-slate-400'}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-black border-2 ${step >= 1 ? 'border-blue-600 bg-blue-50' : 'border-slate-300'}`}>1</div>
            <span className="hidden sm:inline text-xs font-bold uppercase">{t.step1}</span>
          </div>
          <div className={`flex-1 h-0.5 mx-4 ${step >= 2 ? 'bg-blue-600' : 'bg-slate-200'}`}></div>
          <div className={`flex items-center gap-2 ${step >= 2 ? 'text-blue-600' : 'text-slate-400'}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-black border-2 ${step >= 2 ? 'border-blue-600 bg-blue-50' : 'border-slate-300'}`}>2</div>
            <span className="hidden sm:inline text-xs font-bold uppercase">{t.step2}</span>
          </div>
          <div className={`flex-1 h-0.5 mx-4 ${step >= 3 ? 'bg-blue-600' : 'bg-slate-200'}`}></div>
          <div className={`flex items-center gap-2 ${step >= 3 ? 'text-blue-600' : 'text-slate-400'}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-black border-2 ${step >= 3 ? 'border-blue-600 bg-blue-50' : 'border-slate-300'}`}>3</div>
            <span className="hidden sm:inline text-xs font-bold uppercase">{t.step3}</span>
          </div>
        </div>
      </div>

      <div className="flex-1 p-8 lg:p-12">

        {/* Step 1: Trip Details */}
        {step === 1 && (
          <div className="max-w-2xl mx-auto space-y-8 animate-fadeIn">
            <div className="text-center">
              <h2 className="text-2xl font-black text-slate-900 mb-2">{t.step1}</h2>
              <p className="text-slate-400 text-sm">{t.subtitle}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[11px] font-black uppercase tracking-widest text-slate-400">{t.from}</label>
                <input type="text" value={formData.from} onChange={(e) => setFormData({ ...formData, from: e.target.value })} className="w-full p-4 bg-slate-50 rounded-xl border border-slate-200 focus:border-blue-500 outline-none font-bold text-slate-700" placeholder={lang === 'ar' ? 'المطار / الفندق' : 'Airport / Hotel'} />
              </div>
              <div className="space-y-2">
                <label className="text-[11px] font-black uppercase tracking-widest text-slate-400">{t.to}</label>
                <input type="text" value={formData.to} onChange={(e) => setFormData({ ...formData, to: e.target.value })} className="w-full p-4 bg-slate-50 rounded-xl border border-slate-200 focus:border-blue-500 outline-none font-bold text-slate-700" placeholder={lang === 'ar' ? 'العنوان' : 'Destination Address'} />
              </div>

              <div className="space-y-2 md:col-span-2">
                <label className="text-[11px] font-black uppercase tracking-widest text-slate-400">{t.type}</label>
                <div className="flex bg-slate-50 p-1.5 rounded-xl border border-slate-200">
                  {['Arrival', 'Departure', 'Round Trip'].map((type) => (
                    <button
                      key={type}
                      onClick={() => setFormData({ ...formData, serviceType: type as any })}
                      className={`flex-1 py-3 text-xs font-black uppercase tracking-wider rounded-lg transition-all ${formData.serviceType === type
                        ? 'bg-white text-blue-600 shadow-md transform scale-[1.02]'
                        : 'text-slate-400 hover:text-slate-600'
                        }`}
                    >
                      {lang === 'ar' ? (type === 'Arrival' ? 'استقبال' : type === 'Departure' ? 'توديع' : 'ذهاب وعودة') : type}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[11px] font-black uppercase tracking-widest text-slate-400">{t.pickupDate}</label>
                <input type="date" value={formData.date} onChange={(e) => setFormData({ ...formData, date: e.target.value })} className="w-full p-4 bg-slate-50 rounded-xl border border-slate-200 focus:border-blue-500 outline-none font-bold text-slate-700" />
              </div>
              <div className="space-y-2">
                <label className="text-[11px] font-black uppercase tracking-widest text-slate-400">{t.pickupTime}</label>
                <input type="time" value={formData.time} onChange={(e) => setFormData({ ...formData, time: e.target.value })} className="w-full p-4 bg-slate-50 rounded-xl border border-slate-200 focus:border-blue-500 outline-none font-bold text-slate-700" />
              </div>

              {formData.serviceType === 'Round Trip' && (
                <>
                  <div className="space-y-2">
                    <label className="text-[11px] font-black uppercase tracking-widest text-slate-400">{lang === 'ar' ? 'تاريخ العودة' : 'Return Date'}</label>
                    <input type="date" value={formData.returnDate} onChange={(e) => setFormData({ ...formData, returnDate: e.target.value })} className="w-full p-4 bg-slate-50 rounded-xl border border-slate-200 focus:border-blue-500 outline-none font-bold text-slate-700" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[11px] font-black uppercase tracking-widest text-slate-400">{lang === 'ar' ? 'وقت العودة' : 'Return Time'}</label>
                    <input type="time" value={formData.returnTime} onChange={(e) => setFormData({ ...formData, returnTime: e.target.value })} className="w-full p-4 bg-slate-50 rounded-xl border border-slate-200 focus:border-blue-500 outline-none font-bold text-slate-700" />
                  </div>
                </>
              )}
            </div>

            <div className="flex justify-end pt-8">
              <button onClick={nextStep} className="bg-blue-600 text-white px-8 py-4 rounded-xl font-black text-sm uppercase tracking-widest hover:bg-blue-700 shadow-lg shadow-blue-600/20 transition-all">{t.next}</button>
            </div>
          </div>
        )}

        {/* Step 2: Select Car */}
        {step === 2 && (
          <div className="max-w-4xl mx-auto space-y-8 animate-fadeIn">
            <div className="text-center">
              <h2 className="text-2xl font-black text-slate-900 mb-2">{t.selectCar}</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {LIMO_OPTIONS.map((limo) => (
                <button
                  key={limo.id}
                  onClick={() => setSelectedLimo(limo)}
                  className={`group relative overflow-hidden rounded-2xl transition-all text-left border-2 ${selectedLimo.id === limo.id
                    ? 'border-blue-600 ring-4 ring-blue-600/10 shadow-xl'
                    : 'border-slate-100 bg-white hover:border-blue-200 hover:shadow-lg'
                    }`}
                >
                  <div className="aspect-[16/9] overflow-hidden bg-slate-100 relative">
                    <img src={limo.image} alt={limo.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                    <span className="absolute bottom-4 left-5 text-white font-black text-lg uppercase tracking-wider">{limo.name}</span>
                  </div>
                  <div className="p-6 bg-white flex justify-between items-center">
                    <div className="flex gap-4 text-xs font-bold text-slate-500">
                      <span className="flex items-center gap-1"><span className="w-2 h-2 bg-slate-300 rounded-full"></span>{limo.capacity}</span>
                    </div>
                    <span className="text-xl font-black text-blue-600">${limo.price}</span>
                  </div>
                </button>
              ))}
            </div>

            <div className="flex justify-between pt-8">
              <button onClick={prevStep} className="text-slate-400 font-bold px-6 py-4 hover:text-slate-600 uppercase tracking-widest text-xs">{t.prev}</button>
              <button onClick={nextStep} className="bg-blue-600 text-white px-8 py-4 rounded-xl font-black text-sm uppercase tracking-widest hover:bg-blue-700 shadow-lg shadow-blue-600/20 transition-all">{t.next}</button>
            </div>
          </div>
        )}

        {/* Step 3: Books Details */}
        {step === 3 && (
          <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-10 animate-fadeIn">

            {/* Form */}
            <div className="lg:col-span-2 space-y-6">
              <h2 className="text-2xl font-black text-slate-900 mb-6">{t.passengerDetails}</h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input type="text" placeholder={t.fullName} className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-sm font-bold w-full outline-none focus:border-blue-500" />
                <input type="email" placeholder={t.email} className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-sm font-bold w-full outline-none focus:border-blue-500" />
                <input type="tel" placeholder={t.phone} className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-sm font-bold w-full outline-none focus:border-blue-500" />
                <input type="text" placeholder={t.flightNum} className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-sm font-bold w-full outline-none focus:border-blue-500" />
                <input type="number" placeholder={t.bags} className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-sm font-bold w-full outline-none focus:border-blue-500" />
              </div>

              <label className="flex items-center gap-4 p-4 bg-blue-50 border border-blue-100 rounded-xl cursor-pointer">
                <input type="checkbox" checked={formData.meetGreet} onChange={(e) => setFormData({ ...formData, meetGreet: e.target.checked })} className="w-5 h-5 text-blue-600 rounded focus:ring-0" />
                <span className="font-bold text-blue-900 text-sm">{t.meetGreet}</span>
              </label>

              {formData.meetGreet && (
                <div className="animate-fadeIn">
                  <input type="text" placeholder={t.companyName} className="bg-white p-4 rounded-xl border border-slate-200 text-sm font-bold w-full outline-none focus:border-blue-500" />
                </div>
              )}

              <div className="space-y-2">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">{t.passportImg}</span>
                <div className="border-2 border-dashed border-slate-200 rounded-xl p-8 text-center hover:bg-slate-50 transition-colors cursor-pointer">
                  <span className="text-blue-500 font-bold text-sm block mb-1">{t.upload}</span>
                  <span className="text-xs text-slate-400">JPG, PNG, PDF</span>
                </div>
              </div>
            </div>

            {/* Summary */}
            <div className="bg-slate-50 rounded-2xl p-8 h-fit">
              <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-6">{t.summary}</h3>

              <div className="flex items-center gap-4 mb-6">
                <img src={selectedLimo.image} className="w-20 h-20 object-cover rounded-lg" alt="" />
                <div>
                  <div className="text-xs font-bold text-slate-400 uppercase">{selectedLimo.name}</div>
                  <div className="text-blue-600 font-black">{formData.serviceType}</div>
                </div>
              </div>

              <div className="space-y-3 border-t border-slate-200 pt-6">
                <div className="flex justify-between text-xs font-bold text-slate-500">
                  <span>{t.from}:</span>
                  <span className="text-slate-900">{formData.from || '-'}</span>
                </div>
                <div className="flex justify-between text-xs font-bold text-slate-500">
                  <span>{t.to}:</span>
                  <span className="text-slate-900">{formData.to || '-'}</span>
                </div>
                <div className="flex justify-between text-xs font-bold text-slate-500">
                  <span>{t.pickupDate}:</span>
                  <span className="text-slate-900">{formData.date || '-'}</span>
                </div>
                {formData.serviceType === 'Round Trip' && (
                  <div className="flex justify-between text-xs font-bold text-slate-500">
                    <span>{lang === 'ar' ? 'تاريخ العودة' : 'Return Date'}:</span>
                    <span className="text-slate-900">{formData.returnDate || '-'}</span>
                  </div>
                )}
              </div>

              <div className="mt-8 pt-6 border-t border-slate-200">
                <div className="flex justify-between items-end mb-4">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{t.finalPrice}</span>
                  <span className="text-3xl font-black text-blue-600">${finalPrice}</span>
                </div>
                <button className="w-full py-4 bg-blue-600 text-white rounded-xl font-black text-xs uppercase tracking-widest hover:bg-blue-700 shadow-lg shadow-blue-600/20 transition-all">
                  {t.confirm}
                </button>
                <button onClick={prevStep} className="w-full mt-3 py-3 text-slate-400 font-bold text-xs hover:text-slate-600">
                  {t.prev}
                </button>
              </div>
            </div>

          </div>
        )}

      </div>
    </Reveal>
  );
};

export default Limousine;
