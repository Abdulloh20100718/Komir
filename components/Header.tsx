import React, { useState, useEffect } from 'react';
import { Language } from '../types';

interface HeaderProps {
  lang: Language;
  setLang: (l: Language) => void;
  translations: any;
}

const Header: React.FC<HeaderProps> = ({ lang, setLang, translations }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 ${scrolled ? 'bg-[#0b0b0b]/90 backdrop-blur-md py-4 shadow-xl' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <div className="flex items-center space-x-3 group cursor-pointer animate-fade-in-up">
          <div className="w-10 h-10 bg-[#ff6a00] rounded-lg flex items-center justify-center transform group-hover:rotate-12 transition-transform shadow-[0_0_15px_rgba(255,106,0,0.5)] animate-glow-static">
            <span className="text-white font-bold text-xl">M</span>
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-bold tracking-tighter uppercase text-white leading-none group-hover:text-[#ff6a00] transition-colors duration-300">Mazvlyanov</span>
            <span className="text-xs font-semibold text-[#ff6a00] uppercase tracking-widest leading-none drop-shadow-[0_0_8px_rgba(255,106,0,0.6)]">Ko‘mir</span>
          </div>
        </div>

        <div className="hidden md:flex items-center space-x-8">
          <div className="flex bg-[#1a1a1a] rounded-full p-1 border border-white/5">
            {(['UZ', 'RU', 'EN'] as Language[]).map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${lang === l ? 'bg-[#ff6a00] text-white shadow-lg' : 'text-gray-400 hover:text-white'}`}
              >
                {l}
              </button>
            ))}
          </div>

          {/* Desktop Mandatory tel: Link */}
          <a 
            href="tel:+998981151282"
            aria-label="Qo'ng'iroq qilish: +998 98 115 12 82"
            className="flex items-center space-x-3 bg-white/5 hover:bg-white/10 px-6 py-2.5 rounded-full border border-white/10 transition-all group active:scale-95"
          >
            <div className="flex flex-col text-right">
              <span className="text-[10px] text-[#ff6a00] font-bold uppercase tracking-wider">{translations.deliveryInTashkent}</span>
              <span className="text-sm font-bold text-white tracking-wider group-hover:text-[#ff6a00] transition-colors">+998 98 115 12 82</span>
            </div>
            <div className="w-8 h-8 bg-[#ff6a00] rounded-full flex items-center justify-center shadow-[0_0_10px_rgba(255,106,0,0.4)] transition-transform group-hover:scale-110">
               <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            </div>
          </a>
        </div>

        {/* Mobile Mandatory tel: Link & Lang Selector */}
        <div className="md:hidden flex items-center space-x-4">
          <select 
            value={lang} 
            onChange={(e) => setLang(e.target.value as Language)}
            className="bg-[#1a1a1a] text-white text-xs font-bold rounded px-2 py-1 outline-none border border-white/10"
          >
            <option value="UZ">UZ</option>
            <option value="RU">RU</option>
            <option value="EN">EN</option>
          </select>
          <a 
            href="tel:+998981151282" 
            aria-label="Qo'ng'iroq qilish"
            className="text-[#ff6a00] p-2 bg-white/5 rounded-full border border-white/5 active:scale-90 transition-transform"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Header;