import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import CarRental from './components/CarRental';
import Limousine from './components/Limousine';
import TripPackages from './components/TripPackages';
import { translations } from './translations';

import ScrollToTop from './components/ScrollToTop';

const App: React.FC = () => {
  const [lang, setLang] = useState<'en' | 'ar'>('ar');

  useEffect(() => {
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <Router>
      <ScrollToTop />
      <div className={`min-h-screen flex flex-col font-sans bg-white ${lang === 'ar' ? 'font-arabic' : ''}`}>
        <Header lang={lang} setLang={setLang} />

        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home lang={lang} />} />
            <Route path="/cars" element={
              <div className="py-24 bg-blue-50/30 min-h-screen">
                <div className="container mx-auto px-4 lg:px-20">
                  <CarRental lang={lang} />
                </div>
              </div>
            } />
            <Route path="/limousine" element={
              <div className="py-24 bg-blue-50/30 min-h-screen">
                <div className="container mx-auto px-4 lg:px-20">
                  <Limousine lang={lang} />
                </div>
              </div>
            } />
            <Route path="/packages" element={
              <div className="py-24 bg-blue-50/30 min-h-screen">
                <div className="container mx-auto px-4 lg:px-20">
                  <TripPackages lang={lang} />
                </div>
              </div>
            } />
          </Routes>
        </main>

        <Footer lang={lang} />
      </div>
    </Router>
  );
};

export default App;
