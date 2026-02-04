
import React from 'react';
import { Language } from '../types';

const Trust: React.FC<{ lang: Language; translations: any }> = ({ lang, translations }) => {
  const stats = [
    { value: '1,500+', label: translations.clients },
    { value: '12+', label: translations.years },
    { value: '99%', label: translations.satisfaction },
    { value: '100%', label: translations.guarantee },
  ];

  return (
    <section className="py-20 relative">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
        {stats.map((stat, i) => (
          <div key={i} className="text-center group p-6 rounded-2xl bg-[#1a1a1a] border border-white/5 hover:border-[#ff6a00]/30 transition-all duration-300">
            <div className="text-4xl md:text-5xl font-bold text-white mb-2 tracking-tighter group-hover:text-[#ff6a00] transition-colors">
              {stat.value}
            </div>
            <div className="text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] text-gray-500 group-hover:text-white transition-colors">
              {stat.label}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-20 flex flex-wrap justify-center gap-12 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
        <div className="flex items-center space-x-2">
           <svg className="w-8 h-8 text-white" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" fill="currentColor"/></svg>
           <span className="font-bold text-lg uppercase tracking-tighter">Premium Quality</span>
        </div>
        <div className="flex items-center space-x-2">
           <svg className="w-8 h-8 text-white" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="currentColor" strokeWidth="2"/><path d="M7 12.5L10 15.5L17 8.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
           <span className="font-bold text-lg uppercase tracking-tighter">Eco Certified</span>
        </div>
        <div className="flex items-center space-x-2">
           <svg className="w-8 h-8 text-white" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
           <span className="font-bold text-lg uppercase tracking-tighter">Best Seller 2026</span>
        </div>
      </div>
    </section>
  );
};

export default Trust;
