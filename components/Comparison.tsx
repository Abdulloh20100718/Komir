
import React from 'react';
import { Language } from '../types';

const Comparison: React.FC<{ lang: Language; translations: any }> = ({ lang, translations }) => {
  const comparisonData = [
    { type: 'Titan Stone', burning: 'Very High', smoke: 'Medium', quality: '★★★★★' },
    { type: 'Black Dragon', burning: 'High', smoke: 'Very Low', quality: '★★★★★' },
    { type: 'Eco Wood', burning: 'Medium', smoke: 'Low', quality: '★★★★☆' },
    { type: 'Night Core', burning: 'Medium', smoke: 'Medium', quality: '★★★★☆' },
    { type: 'Street Grill', burning: 'High', smoke: 'High', quality: '★★★☆☆' },
    { type: 'Diamond Elite', burning: 'High', smoke: 'Zero', quality: '★★★★★' },
  ];

  return (
    <section className="py-20">
      <div className="mb-16 text-center">
        <h2 className="text-4xl md:text-5xl font-bold uppercase tracking-tighter text-glow">{translations.title}</h2>
        <p className="text-gray-400 mt-4 max-w-xl mx-auto">{lang === 'UZ' ? 'Ehtiyojingizga mosini tanlang' : 'Выберите подходящий для ваших нужд'}</p>
      </div>

      <div className="overflow-x-auto rounded-3xl border border-white/5 bg-[#1a1a1a]/50 backdrop-blur-sm">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-white/10 bg-black/40">
              <th className="px-8 py-6 text-xs font-bold uppercase tracking-widest text-[#ff6a00]">{translations.type}</th>
              <th className="px-8 py-6 text-xs font-bold uppercase tracking-widest text-[#ff6a00]">{translations.burning}</th>
              <th className="px-8 py-6 text-xs font-bold uppercase tracking-widest text-[#ff6a00]">{translations.smoke}</th>
              <th className="px-8 py-6 text-xs font-bold uppercase tracking-widest text-[#ff6a00]">{translations.quality}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {comparisonData.map((row, i) => (
              <tr key={i} className="hover:bg-white/5 transition-colors group">
                <td className="px-8 py-6 text-sm font-bold text-white group-hover:text-[#ff6a00] transition-colors">{row.type}</td>
                <td className="px-8 py-6 text-sm text-gray-300">{row.burning}</td>
                <td className="px-8 py-6 text-sm text-gray-300">{row.smoke}</td>
                <td className="px-8 py-6 text-sm text-[#ff6a00] tracking-widest">{row.quality}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default Comparison;
