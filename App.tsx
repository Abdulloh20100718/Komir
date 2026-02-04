
import React, { useState, useEffect } from 'react';
import { Language } from './types';
import { TRANSLATIONS, PRODUCTS, PHONE_NUMBER } from './constants';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductGrid from './components/ProductGrid';
import Comparison from './components/Comparison';
import Delivery from './components/Delivery';
import Trust from './components/Trust';
import Footer from './components/Footer';
import Quiz from './components/Quiz';

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('UZ');
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const t = TRANSLATIONS[lang];

  return (
    <div className="min-h-screen bg-[#0b0b0b] text-white selection:bg-[#ff6a00] selection:text-white overflow-x-hidden">
      {/* Background Smoke Parallax Elements */}
      <div 
        className="fixed inset-0 pointer-events-none z-0 opacity-20"
        style={{ transform: `translateY(${scrollY * 0.1}px)` }}
      >
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gray-600 rounded-full blur-[100px] animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-orange-900 rounded-full blur-[120px] animate-pulse delay-1000"></div>
      </div>

      <Header lang={lang} setLang={setLang} translations={t.header} />
      
      <main className="relative z-10">
        <Hero scrollY={scrollY} lang={lang} translations={t.hero} />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-32">
          <ProductGrid lang={lang} translations={t.products} products={PRODUCTS} scrollY={scrollY} />
          
          <Quiz lang={lang} translations={t.quiz} />

          <Comparison lang={lang} translations={t.comparison} />
          
          <Trust lang={lang} translations={t.trust} />
          
          <Delivery lang={lang} translations={t.delivery} />
        </div>
      </main>

      <Footer lang={lang} setLang={setLang} translations={t.footer} />

      {/* Floating Sticky Call Button for Mobile */}
      <a 
        href={`tel:${PHONE_NUMBER}`}
        aria-label="Buyurtma berish uchun qo'ng'iroq"
        className="fixed bottom-6 right-6 z-50 md:hidden bg-[#ff6a00] text-white p-5 rounded-full shadow-2xl fire-glow flex items-center justify-center animate-bounce hover:scale-110 active:scale-95 transition-transform"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" viewBox="0 0 20 20" fill="currentColor">
          <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 005.505 5.505l.773-1.548a1 1 0 011.06-.539l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
        </svg>
      </a>
    </div>
  );
};

export default App;
