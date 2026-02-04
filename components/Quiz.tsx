
import React, { useState } from 'react';
import { Language, Product } from '../types';
import { PRODUCTS, PHONE_NUMBER } from '../constants';

interface QuizProps {
  lang: Language;
  translations: any;
}

const Quiz: React.FC<QuizProps> = ({ lang, translations }) => {
  const [step, setStep] = useState(0); // 0: start, 1-3: questions, 4: result
  const [answers, setAnswers] = useState<number[]>([]);
  const [recommendedProduct, setRecommendedProduct] = useState<Product | null>(null);

  const calculateResult = (finalAnswers: number[]) => {
    const [q1, q2, q3] = finalAnswers;
    
    let resultId = 'street-grill'; // Default

    // Logic for 6 types:
    // Q1: 0: BBQ, 1: Rest, 2: Heating, 3: Eco
    // Q2: 0: 1-2h, 1: 3-5h, 2: 8h+
    // Q3: 0: Normal, 1: Smokeless

    if (q3 === 1) {
      // Smokeless requirement usually points to Diamond or Eco/Dragon depending on use
      if (q1 === 1) resultId = 'black-dragon';
      else if (q1 === 3) resultId = 'eco-wood';
      else resultId = 'diamond-elite';
    } else {
      if (q1 === 1) resultId = 'black-dragon';
      else if (q1 === 2) {
        if (q2 === 2) resultId = 'night-core';
        else resultId = 'titan-stone';
      } else if (q1 === 3) resultId = 'eco-wood';
      else {
        // BBQ case
        if (q2 === 0) resultId = 'street-grill';
        else if (q2 === 1) resultId = 'black-dragon';
        else resultId = 'titan-stone';
      }
    }

    const product = PRODUCTS.find(p => p.id === resultId) || PRODUCTS[0];
    setRecommendedProduct(product);
    setStep(4);
  };

  const handleSelect = (idx: number) => {
    const newAnswers = [...answers, idx];
    if (step < 3) {
      setAnswers(newAnswers);
      setStep(step + 1);
    } else {
      calculateResult(newAnswers);
    }
  };

  const restart = () => {
    setStep(0);
    setAnswers([]);
    setRecommendedProduct(null);
  };

  const questions = [
    {
      q: translations.q1,
      options: [translations.q1_o1, translations.q1_o2, translations.q1_o3, translations.q1_o4]
    },
    {
      q: translations.q2,
      options: [translations.q2_o1, translations.q2_o2, translations.q2_o3]
    },
    {
      q: translations.q3,
      options: [translations.q3_o1, translations.q3_o2]
    }
  ];

  return (
    <section className="py-32 relative overflow-hidden bg-black/40 rounded-[3rem] border border-white/5 my-20">
      {/* Background visual element */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(255,106,0,0.05)_0%,transparent_70%)] pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
        {step === 0 && (
          <div className="space-y-10 animate-in fade-in slide-in-from-bottom-8 duration-1000">
            <div className="inline-block px-4 py-1.5 rounded-full bg-[#ff6a00]/10 border border-[#ff6a00]/20 text-[#ff6a00] text-[10px] font-black uppercase tracking-[0.4em] mb-4">
              AI Intelligent Match
            </div>
            <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter text-white leading-none">
              {translations.title}
            </h2>
            <p className="text-gray-400 text-lg md:text-xl font-medium max-w-xl mx-auto leading-relaxed opacity-80">
              {translations.subtitle}
            </p>
            <div className="pt-6">
              <button
                onClick={() => setStep(1)}
                className="group relative px-16 py-6 bg-[#ff6a00] text-white font-black uppercase tracking-[0.3em] rounded-2xl shadow-[0_0_50px_rgba(255,106,0,0.4)] hover:shadow-[0_0_70px_rgba(255,106,0,0.6)] transition-all active:scale-95 overflow-hidden"
              >
                <span className="absolute inset-0 bg-white/10 translate-x-full group-hover:translate-x-0 transition-transform duration-500"></span>
                <span className="relative">{translations.start}</span>
              </button>
            </div>
          </div>
        )}

        {step >= 1 && step <= 3 && (
          <div className="space-y-16 animate-in fade-in zoom-in-95 duration-700">
            <div className="flex justify-center items-center space-x-4">
              {[1, 2, 3].map(i => (
                <div key={i} className="flex flex-col items-center">
                   <div className={`w-16 h-1.5 rounded-full transition-all duration-700 ${i <= step ? 'bg-[#ff6a00] shadow-[0_0_15px_rgba(255,106,0,0.6)]' : 'bg-white/10'}`}></div>
                   <span className={`text-[9px] font-black mt-2 tracking-widest uppercase ${i === step ? 'text-[#ff6a00]' : 'text-gray-600'}`}>0{i}</span>
                </div>
              ))}
            </div>
            
            <div className="space-y-4">
               <h3 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tighter leading-tight max-w-2xl mx-auto">
                {questions[step - 1].q}
              </h3>
              <div className="w-16 h-1 bg-[#ff6a00] mx-auto rounded-full"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {questions[step - 1].options.map((opt, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSelect(idx)}
                  className="relative p-8 bg-[#0d0d0d] border border-white/5 hover:border-[#ff6a00]/60 hover:bg-[#ff6a00]/5 text-left rounded-3xl transition-all duration-500 group active:scale-[0.98] overflow-hidden"
                >
                  <div className="absolute top-0 left-0 w-1 h-full bg-[#ff6a00] scale-y-0 group-hover:scale-y-100 transition-transform duration-500 origin-top"></div>
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#ff6a00] opacity-0 group-hover:opacity-100 transition-opacity mb-2 block">Option 0{idx + 1}</span>
                  <span className="text-xl text-gray-400 font-bold group-hover:text-white transition-colors">{opt}</span>
                </button>
              ))}
            </div>

            <button 
              onClick={() => { if (step > 1) { setStep(step - 1); setAnswers(answers.slice(0, -1)); } else { restart(); } }}
              className="group flex items-center justify-center space-x-3 text-gray-500 hover:text-[#ff6a00] uppercase text-[10px] font-black tracking-[0.4em] transition-all mx-auto"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform group-hover:-translate-x-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              <span>{translations.prev}</span>
            </button>
          </div>
        )}

        {step === 4 && recommendedProduct && (
          <div className="space-y-12 animate-in fade-in slide-in-from-bottom-12 duration-1000">
            <div className="space-y-4">
              <span className="text-[11px] font-black uppercase tracking-[0.5em] text-[#ff6a00]">{translations.result}</span>
              <h3 className="text-6xl md:text-8xl font-black uppercase tracking-tighter text-white text-glow leading-none">{recommendedProduct.name[lang]}</h3>
            </div>

            <div className="flex flex-col lg:flex-row items-center gap-12 bg-[#0d0d0d] p-10 md:p-16 rounded-[4rem] border border-white/5 shadow-2xl relative group overflow-hidden">
              {/* Dynamic fire background for result */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,106,0,0.1)_0%,transparent_70%)] animate-heat opacity-50"></div>
              
              <div className="w-full lg:w-1/2 relative">
                <div className="absolute inset-0 bg-[#ff6a00]/30 rounded-full blur-[100px] animate-pulse"></div>
                <img 
                  src={recommendedProduct.image} 
                  alt={recommendedProduct.name[lang]} 
                  className="w-full h-auto relative z-10 scale-125 drop-shadow-[0_0_50px_rgba(255,106,0,0.5)] animate-glow-static transition-transform duration-1000 group-hover:rotate-6"
                />
              </div>

              <div className="w-full lg:w-1/2 text-left space-y-10 relative z-10">
                <div className="space-y-4">
                   <div className="text-[10px] font-black uppercase tracking-[0.3em] text-[#ff6a00]">Sizning tanlovingiz</div>
                   <p className="text-2xl text-gray-300 font-light leading-relaxed">
                    {recommendedProduct.description[lang]}
                  </p>
                </div>
                
                <div className="grid grid-cols-2 gap-10 py-10 border-y border-white/10">
                  <div className="space-y-2">
                    <span className="text-[10px] uppercase tracking-[0.4em] text-[#ff6a00] font-black opacity-60">{translations.burningPower}</span>
                    <div className="text-2xl text-white font-black tracking-tighter">{recommendedProduct.burningPower}</div>
                  </div>
                  <div className="space-y-2">
                    <span className="text-[10px] uppercase tracking-[0.4em] text-[#ff6a00] font-black opacity-60">{translations.duration}</span>
                    <div className="text-2xl text-white font-black tracking-tighter">{recommendedProduct.duration}</div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-6">
                  <a 
                    href={`tel:${PHONE_NUMBER}`}
                    className="flex-grow flex items-center justify-center gap-4 bg-[#ff6a00] text-white px-10 py-6 rounded-2xl font-black uppercase tracking-[0.3em] text-[11px] shadow-[0_0_40px_rgba(255,106,0,0.4)] hover:shadow-[0_0_60px_rgba(255,106,0,0.6)] transition-all active:scale-95"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 animate-pulse" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 005.505 5.505l.773-1.548a1 1 0 011.06-.539l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                    </svg>
                    {translations.orderNow}
                  </a>
                  <button 
                    onClick={restart}
                    className="px-10 py-6 border border-white/10 text-white font-black uppercase tracking-[0.3em] text-[10px] rounded-2xl hover:bg-white/5 transition-all active:scale-95"
                  >
                    {translations.restart}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Quiz;
