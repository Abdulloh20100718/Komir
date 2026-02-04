
import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Product, Language } from '../types';
import { PHONE_NUMBER } from '../constants';

interface ProductGridProps {
  lang: Language;
  translations: any;
  products: Product[];
  scrollY: number;
}

const ProductGrid: React.FC<ProductGridProps> = ({ lang, translations, products, scrollY }) => {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  return (
    <section id="products" className="scroll-mt-24">
      <div className="mb-24 text-center">
        <h2 className="text-5xl md:text-8xl font-black uppercase tracking-tighter text-glow mb-6 italic">
          {translations.sectionTitle}
        </h2>
        <div className="w-32 h-2 bg-[#ff6a00] mx-auto rounded-full shadow-[0_0_20px_rgba(255,106,0,0.8)]"></div>
        <p className="mt-8 text-gray-400 max-w-2xl mx-auto text-xl font-light">
          {lang === 'UZ' ? 'Har bir ko‘mir turi o‘ziga xos cinematic muhit va xususiyatga ega.' : 
           lang === 'RU' ? 'Каждый вид угля обладает уникальной кинематографической средой и характеристиками.' : 
           'Each charcoal type features a unique cinematic environment and distinct characteristics.'}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
        {products.map((p, idx) => (
          <ProductCard 
            key={p.id} 
            product={p} 
            lang={lang} 
            translations={translations} 
            index={idx} 
            onViewDetails={() => setSelectedProduct(p)}
            globalScrollY={scrollY}
          />
        ))}
      </div>

      {selectedProduct && (
        <ProductOverlay 
          product={selectedProduct} 
          lang={lang} 
          translations={translations} 
          onClose={() => setSelectedProduct(null)} 
        />
      )}
    </section>
  );
};

const ProductCard: React.FC<{ 
  product: Product; 
  lang: Language; 
  translations: any; 
  index: number;
  onViewDetails: () => void;
  globalScrollY: number;
}> = ({ product, lang, translations, index, onViewDetails, globalScrollY }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );
    if (cardRef.current) observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setMousePos({ x, y });
  };

  const env = useMemo(() => {
    const environments = [
      {
        id: 'titan-stone',
        bg: 'https://images.unsplash.com/photo-1541411191165-f184eaf9509e?auto=format&fit=crop&q=40&w=800',
        overlay: 'from-orange-950/90',
        accent: '#ff6a00',
        reveal: 'translate-y-40 rotate-2'
      },
      {
        id: 'black-dragon',
        bg: 'https://images.unsplash.com/photo-1521791136064-7986c2923216?auto=format&fit=crop&q=40&w=800',
        overlay: 'from-red-950/90',
        accent: '#ff2200',
        reveal: '-translate-x-40 skew-x-3'
      },
      {
        id: 'eco-wood',
        bg: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=40&w=800',
        overlay: 'from-green-950/90',
        accent: '#33ff33',
        reveal: 'scale-75 blur-md'
      },
      {
        id: 'night-core',
        bg: 'https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?auto=format&fit=crop&q=40&w=800',
        overlay: 'from-blue-950/90',
        accent: '#0088ff',
        reveal: '-translate-y-40'
      },
      {
        id: 'street-grill',
        bg: 'https://images.unsplash.com/photo-1555392336-749e29a98299?auto=format&fit=crop&q=40&w=800',
        overlay: 'from-gray-900/95',
        accent: '#ffffff',
        reveal: 'translate-x-40 -rotate-2'
      },
      {
        id: 'diamond-elite',
        bg: 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&q=40&w=800',
        overlay: 'from-cyan-950/90',
        accent: '#00ffff',
        reveal: 'scale-125 opacity-0'
      }
    ];
    return environments[index % environments.length];
  }, [index]);

  const cardStyle = {
    transform: isHovered 
      ? `perspective(1000px) rotateY(${mousePos.x * 12}deg) rotateX(${mousePos.y * -12}deg) translateY(-15px)`
      : 'perspective(1000px) rotateY(0deg) rotateX(0deg) translateY(0)',
    transition: isHovered ? 'none' : 'transform 0.8s cubic-bezier(0.23, 1, 0.32, 1)'
  };

  return (
    <div 
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`group relative h-[700px] bg-[#111] rounded-[3.5rem] overflow-hidden transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] border border-white/5 hover:border-white/20 ${isVisible ? 'opacity-100 translate-x-0 translate-y-0 scale-100 rotate-0' : `opacity-0 ${env.reveal}`}`}
      style={cardStyle}
    >
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center grayscale brightness-[0.2] transition-all duration-1000 group-hover:grayscale-0 group-hover:brightness-[0.4]"
        style={{ 
          backgroundImage: `url(${env.bg})`,
          transform: `translateY(${(globalScrollY % 2000) * 0.05}px) scale(${isHovered ? 1.2 : 1.1})`
        }}
      />
      <div className={`absolute inset-0 z-5 bg-gradient-to-t ${env.overlay} to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-700`}></div>

      <div className="absolute top-12 left-0 z-30 px-10 py-4 bg-[#ff6a00] text-white font-black uppercase tracking-[0.5em] text-[11px] italic skew-x-[-15deg] -translate-x-4 shadow-[15px_15px_40px_rgba(0,0,0,0.6)]">
        <span className="skew-x-[15deg] block">{product.concept[lang]}</span>
      </div>

      <div className="relative h-3/5 flex items-center justify-center p-14 z-10 pointer-events-none">
        <div className="absolute inset-0 flex items-center justify-center">
            <div 
              className={`w-72 h-72 rounded-full blur-[110px] animate-heat opacity-30`}
              style={{ backgroundColor: env.accent }}
            ></div>
        </div>
        <img 
          src={product.image} 
          alt={product.name[lang]} 
          className={`w-full h-full object-contain drop-shadow-[0_0_50px_rgba(0,0,0,0.9)] transition-all duration-1000 ease-[cubic-bezier(0.23,1,0.32,1)] ${isHovered ? 'scale-125 rotate-6 brightness-125 drop-shadow-[0_0_60px_rgba(255,106,0,0.4)]' : 'scale-105'}`}
          style={{ transform: `translateY(${mousePos.y * -40}px) rotate(${mousePos.x * 5}deg)` }}
        />
        {isHovered && (
          <div className="absolute inset-0 z-20">
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_bottom,rgba(255,106,0,0.15)_0%,transparent_70%)] animate-heat"></div>
            {[...Array(5)].map((_, i) => (
              <div 
                key={i} 
                className="absolute w-1 h-1 bg-[#ff6a00] rounded-full animate-ember blur-[1px]" 
                style={{ 
                  left: `${20 + Math.random() * 60}%`, 
                  bottom: `${10 + Math.random() * 20}%`,
                  animationDelay: `${Math.random() * 2}s`,
                  animationDuration: `${2 + Math.random() * 2}s`
                }}
              ></div>
            ))}
          </div>
        )}
      </div>

      <div className="relative z-30 p-12 h-2/5 flex flex-col justify-end bg-gradient-to-t from-black via-black/90 to-transparent">
        <div className="mb-6 cursor-pointer" onClick={onViewDetails}>
          <h3 className={`text-5xl font-black text-white uppercase tracking-tighter leading-none mb-3 transition-all duration-700 ${isHovered ? 'text-[#ff6a00] -translate-x-2' : ''}`}>
            {product.name[lang]}
          </h3>
          <div className={`h-1.5 bg-[#ff6a00] transition-all duration-1000 ${isHovered ? 'w-full' : 'w-12'}`}></div>
        </div>
        
        <p className={`text-gray-400 text-base font-medium line-clamp-2 mb-8 transition-colors duration-700 ${isHovered ? 'text-white' : ''}`}>
          {product.description[lang]}
        </p>

        <div className="flex items-center gap-4">
          <a 
            href={`tel:${PHONE_NUMBER}`}
            aria-label={`${product.name[lang]} - ${translations.orderNow}`}
            className="flex-grow flex items-center justify-center gap-3 bg-[#ff6a00] text-white py-4 px-6 rounded-2xl font-black uppercase tracking-widest text-xs shadow-lg shadow-[#ff6a00]/20 hover:shadow-[#ff6a00]/40 transition-all active:scale-95 group/btn overflow-hidden relative"
          >
            <span className="absolute inset-0 bg-white/10 -translate-x-full group-hover/btn:translate-x-0 transition-transform duration-300"></span>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 relative z-10" viewBox="0 0 20 20" fill="currentColor">
              <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 005.505 5.505l.773-1.548a1 1 0 011.06-.539l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
            </svg>
            <span className="relative z-10">{translations.orderNow}</span>
          </a>

          <button 
            onClick={onViewDetails}
            aria-label={translations.viewDetails}
            className="w-14 h-14 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center group-hover:border-white/30 transition-all duration-300 transform active:scale-95"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

const ProductOverlay: React.FC<{ 
  product: Product; 
  lang: Language; 
  translations: any; 
  onClose: () => void;
}> = ({ product, lang, translations, onClose }) => {
  const [activeWeight, setActiveWeight] = useState(10);
  const totalPrice = product.basePrice * activeWeight;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-10 overflow-hidden">
      <div 
        className="absolute inset-0 bg-black/98 backdrop-blur-3xl animate-in fade-in duration-700 cursor-pointer"
        onClick={onClose}
      ></div>
      
      <div className="relative w-full max-w-7xl bg-[#080808] rounded-[4.5rem] border border-white/10 overflow-hidden shadow-[0_0_200px_rgba(255,106,0,0.25)] flex flex-col lg:flex-row animate-in zoom-in-95 slide-in-from-bottom-24 duration-1000 ease-[cubic-bezier(0.23,1,0.32,1)]">
        <button 
          onClick={onClose}
          className="absolute top-12 right-12 z-50 w-20 h-20 bg-white/5 hover:bg-[#ff6a00] border border-white/10 rounded-full flex items-center justify-center text-white transition-all hover:rotate-90 hover:scale-110 active:scale-95 shadow-2xl"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="relative lg:w-1/2 h-[550px] lg:h-auto overflow-hidden flex items-center justify-center p-20 bg-black">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,106,0,0.3)_0%,transparent_80%)] animate-heat opacity-40"></div>
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
          <img 
            src={product.image} 
            alt={product.name[lang]} 
            className="w-full h-full object-contain relative z-10 drop-shadow-[0_0_120px_rgba(0,0,0,1)] animate-glow-static scale-110 lg:scale-150 rotate-6"
          />
          <div className="absolute -bottom-10 -left-10 z-0 select-none pointer-events-none">
             <span className="text-[250px] font-black text-white/[0.03] uppercase leading-none tracking-tighter">MAZVLYANOV</span>
          </div>
        </div>

        <div className="lg:w-1/2 p-16 lg:p-28 flex flex-col justify-center max-h-[98vh] overflow-y-auto custom-scrollbar bg-[#080808]">
          <div className="mb-14">
            <span className="text-[14px] text-[#ff6a00] font-black uppercase tracking-[1em] mb-6 block animate-in slide-in-from-left-12 duration-700 italic">
              {product.concept[lang]}
            </span>
            <h2 className="text-7xl lg:text-9xl font-black text-white uppercase tracking-tighter leading-[0.8] mb-10 animate-in slide-in-from-left-16 duration-1000 italic">
              {product.name[lang]}
            </h2>
            <p className="text-2xl text-gray-400 font-light leading-relaxed animate-in fade-in duration-1000 delay-500 max-w-xl">
              {product.description[lang]}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 mb-20 animate-in slide-in-from-bottom-12 duration-1000 delay-700">
            {product.specs.map((spec, i) => (
              <div key={i} className="flex flex-col space-y-4 p-8 bg-white/5 rounded-[2.5rem] border border-white/5 hover:border-[#ff6a00]/50 transition-all group/spec">
                <span className="text-[12px] text-gray-500 font-black uppercase tracking-[0.4em] group-hover/spec:text-[#ff6a00] transition-colors">{spec.label[lang]}</span>
                <span className="text-3xl font-black text-white tracking-tighter">{spec.value}</span>
              </div>
            ))}
          </div>

          <div className="space-y-14 animate-in slide-in-from-bottom-24 duration-1000 delay-900">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-10 p-12 bg-white/5 rounded-[3.5rem] border border-white/5 shadow-inner">
              <div className="flex bg-black/60 p-2.5 rounded-[2rem] border border-white/5">
                {[5, 10, 25, 50].map((w) => (
                  <button
                    key={w}
                    onClick={() => setActiveWeight(w)}
                    className={`px-10 py-5 rounded-[1.5rem] text-sm font-black transition-all ${activeWeight === w ? 'bg-[#ff6a00] text-white shadow-[0_0_40px_rgba(255,106,0,0.6)] scale-110' : 'text-gray-500 hover:text-white hover:bg-white/10'}`}
                  >
                    {w} kg
                  </button>
                ))}
              </div>
              <div className="text-right">
                <span className="text-[12px] text-gray-500 font-black uppercase tracking-[0.5em] block mb-3 opacity-60 italic">Current Estimate</span>
                <span className="text-6xl font-black text-[#ff6a00] tracking-tighter italic drop-shadow-[0_0_20px_rgba(255,106,0,0.4)]">
                  {totalPrice.toLocaleString()} <span className="text-2xl">UZS</span>
                </span>
              </div>
            </div>

            <a 
              href={`tel:${PHONE_NUMBER}`}
              className="group relative w-full py-10 rounded-[3rem] bg-[#ff6a00] text-white text-center font-black uppercase tracking-[0.8em] text-base transition-all hover:shadow-[0_0_100px_rgba(255,106,0,0.7)] active:scale-[0.98] flex items-center justify-center gap-8 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/30 to-white/0 -translate-x-full group-hover:animate-shimmer pointer-events-none"></div>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 animate-pulse" viewBox="0 0 20 20" fill="currentColor">
                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 005.505 5.505l.773-1.548a1 1 0 011.06-.539l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
              </svg>
              <span>{translations.orderNow}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductGrid;
