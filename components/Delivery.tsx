
import React from 'react';
import { Language } from '../types';
import { PHONE_NUMBER, DISPLAY_PHONE } from '../constants';

const Delivery: React.FC<{ lang: Language; translations: any }> = ({ lang, translations }) => {
  return (
    <section className="py-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="relative h-[400px] rounded-3xl overflow-hidden group">
          <img 
            src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1000&auto=format&fit=crop" 
            alt="Delivery"
            className="w-full h-full object-cover grayscale brightness-50 group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>
          <div className="absolute bottom-10 left-10">
            <h3 className="text-3xl font-bold uppercase tracking-tighter mb-2">{translations.acrossTashkent}</h3>
            <div className="flex items-center space-x-4 text-[#ff6a00] font-bold text-sm tracking-widest uppercase">
              <span className="flex items-center">
                <span className="w-2 h-2 bg-[#ff6a00] rounded-full mr-2 animate-ping"></span>
                Express 24/7
              </span>
              <span>All Districts</span>
            </div>
          </div>
        </div>

        <div className="space-y-10">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold uppercase tracking-tighter mb-4 text-glow">{translations.title}</h2>
            <div className="w-16 h-1 bg-[#ff6a00]"></div>
          </div>

          <div className="space-y-8">
            <div className="flex items-start space-x-6">
              <div className="w-12 h-12 bg-[#ff6a00]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-[#ff6a00]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div>
                <h4 className="text-lg font-bold text-white uppercase tracking-wider mb-1">{translations.pickup}</h4>
                <p className="text-gray-400 font-light">{translations.address}</p>
              </div>
            </div>

            <div className="flex items-start space-x-6">
              <div className="w-12 h-12 bg-[#ff6a00]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-[#ff6a00]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h4 className="text-lg font-bold text-white uppercase tracking-wider mb-1">{translations.workingHours}</h4>
                <p className="text-gray-400 font-light">{translations.workingHours.split(': ')[1]}</p>
              </div>
            </div>
          </div>

          <a 
            href={`tel:${PHONE_NUMBER}`}
            aria-label="Buyurtma uchun qo'ng'iroq qilish"
            className="inline-flex items-center space-x-6 bg-white/5 border border-white/10 hover:border-[#ff6a00] hover:bg-[#ff6a00]/10 px-10 py-6 rounded-2xl transition-all group active:scale-95 shadow-xl"
          >
            <div className="flex flex-col">
              <span className="text-[10px] font-bold text-[#ff6a00] uppercase tracking-[0.3em] mb-1">Aloqa markazi</span>
              <span className="text-2xl font-bold tracking-tighter text-white">{DISPLAY_PHONE}</span>
            </div>
            <div className="w-12 h-12 bg-[#ff6a00] rounded-full flex items-center justify-center group-hover:scale-110 transition-transform shadow-[0_0_20px_rgba(255,106,0,0.4)]">
               <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Delivery;
