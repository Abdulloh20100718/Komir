
import React from 'react';
import { Language } from '../types';
import { PHONE_NUMBER } from '../constants';

interface HeroProps {
  scrollY: number;
  lang: Language;
  translations: any;
}

const Hero: React.FC<HeroProps> = ({ scrollY, lang, translations }) => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Parallax Layers */}
      <div 
        className="absolute inset-0 z-0 bg-charcoal-gradient"
        style={{ transform: `scale(${1 + scrollY * 0.0005})` }}
      />
      
      {/* Background Particles/Smoke */}
      <div 
        className="absolute inset-0 z-10 opacity-30 mix-blend-screen"
        style={{ transform: `translateY(${scrollY * 0.2}px)` }}
      >
        <img 
          src="img.png" 
          alt="Atmosphere"
          className="w-full h-full object-cover grayscale brightness-50 contrast-150"
        />
      </div>

      {/* Fire/Heat Overlay */}
      <div className="absolute inset-0 z-15 bg-gradient-to-b from-transparent via-[#ff6a0010] to-transparent pointer-events-none opacity-50"></div>

      {/* Main Hero Content */}
      <div className="relative z-20 text-center px-4 max-w-5xl mx-auto">
        <div 
          className="mb-8 transform transition-all duration-1000"
          style={{ transform: `translateY(${scrollY * -0.15}px)` }}
        >
          <div className="inline-block mb-4">
            <h2 className="text-[#ff6a00] text-lg font-bold tracking-[0.6em] uppercase animate-pulse cursor-default">
              Mazvlyanov Ko‘mir
            </h2>
          </div>
          
          <h1 className="text-6xl md:text-9xl font-bold uppercase tracking-tighter text-white leading-[0.85] text-glow mb-8 select-none">
            {translations.title.split(' — ').map((part: string, i: number) => (
              <span key={i} className="block transition-transform duration-300 hover:skew-x-1">{part}{i === 0 ? ' —' : ''}</span>
            ))}
          </h1>
          
          <p className="text-gray-400 text-lg md:text-2xl font-light max-w-2xl mx-auto mb-12 tracking-wide leading-relaxed">
            {translations.subtext}
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
            <a 
              href={`tel:${PHONE_NUMBER}`}
              aria-label="Buyurtma berish uchun qo'ng'iroq qilish"
              className="group relative inline-flex items-center justify-center px-12 py-6 font-bold text-white transition-all duration-300 bg-[#ff6a00] rounded-2xl shadow-[0_0_30px_rgba(255,106,0,0.4)] hover:shadow-[0_0_50px_rgba(255,106,0,0.6)] hover:scale-105 active:scale-95 overflow-hidden"
            >
              <span className="absolute inset-0 transition-transform duration-500 -translate-x-full group-hover:translate-x-0 bg-white/10"></span>
              <span className="relative uppercase tracking-[0.2em] flex items-center gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 animate-pulse" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 005.505 5.505l.773-1.548a1 1 0 011.06-.539l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                </svg>
                {translations.cta}
              </span>
            </a>
            
            <a 
              href="#products"
              className="text-white hover:text-[#ff6a00] font-bold uppercase tracking-widest text-sm transition-all duration-300 flex items-center space-x-3 group border-b border-transparent hover:border-[#ff6a00] pb-1"
            >
              <span>{lang === 'UZ' ? 'Mahsulotlar' : lang === 'RU' ? 'Продукция' : 'Products'}</span>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 transform group-hover:translate-y-2 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-[#0b0b0b] to-transparent z-40"></div>
    </section>
  );
};

export default Hero;
