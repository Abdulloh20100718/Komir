
import React from 'react';
import { Language } from '../types';

interface FooterProps {
  lang: Language;
  setLang: (l: Language) => void;
  translations: any;
}

const Footer: React.FC<FooterProps> = ({ lang, setLang, translations }) => {
  return (
    <footer className="bg-[#050505] border-t border-white/5 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-12 md:space-y-0">
          <div className="flex flex-col items-center md:items-start space-y-4">
            <div className="flex items-center space-x-3 group cursor-pointer">
              <div className="w-12 h-12 bg-[#ff6a00] rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(255,106,0,0.4)]">
                <span className="text-white font-bold text-2xl">M</span>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold tracking-tighter uppercase text-white leading-none">Mazvlyanov</span>
                <span className="text-sm font-semibold text-[#ff6a00] uppercase tracking-[0.3em] leading-none">Ko‘mir</span>
              </div>
            </div>
            <p className="text-gray-500 text-sm max-w-xs text-center md:text-left">
              {lang === 'UZ' ? 'Toshkentdagi eng ishonchli premium ko‘mir yetkazib beruvchisi.' : 'Самый надежный поставщик премиального угля в Ташкенте.'}
            </p>
          </div>

          <div className="flex flex-col items-center space-y-6">
            <div className="flex items-center space-x-8">
              {(['UZ', 'RU', 'EN'] as Language[]).map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  className={`text-sm font-bold tracking-widest transition-all ${lang === l ? 'text-[#ff6a00]' : 'text-gray-500 hover:text-white'}`}
                >
                  {l}
                </button>
              ))}
            </div>
            <div className="flex space-x-6">
              {['Instagram', 'Telegram', 'Facebook'].map((social) => (
                <a key={social} href="#" className="text-gray-500 hover:text-[#ff6a00] transition-colors text-xs font-bold uppercase tracking-widest">{social}</a>
              ))}
            </div>
          </div>

          <div className="text-center md:text-right space-y-4">
             <a 
              href="tel:+998981151282"
              className="block text-2xl font-bold text-white hover:text-[#ff6a00] transition-colors tracking-tighter"
            >
              +998 98 115 12 82
            </a>
            <p className="text-gray-500 text-xs font-medium uppercase tracking-[0.2em]">
              Tuzel-1, Ulug‘bek 15-uy, Tashkent
            </p>
          </div>
        </div>

        <div className="mt-20 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-[10px] text-gray-600 font-bold uppercase tracking-widest space-y-4 md:space-y-0">
          <span>{translations.copyright}</span>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
