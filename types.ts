
export type Language = 'UZ' | 'RU' | 'EN';

export interface ProductDetail {
  label: Record<Language, string>;
  value: string;
}

export interface Product {
  id: string;
  name: Record<Language, string>;
  description: Record<Language, string>;
  concept: Record<Language, string>;
  image: string;
  basePrice: number;
  burningPower: string;
  duration: string;
  smokeLevel: string;
  quality: string;
  specs: ProductDetail[];
}

export interface Translations {
  header: {
    deliveryInTashkent: string;
    callNow: string;
  };
  hero: {
    title: string;
    subtext: string;
    cta: string;
  };
  products: {
    sectionTitle: string;
    kg: string;
    orderNow: string;
    burningPower: string;
    duration: string;
    smokeLevel: string;
    quality: string;
    viewDetails: string;
    close: string;
  };
  comparison: {
    title: string;
    type: string;
    burning: string;
    smoke: string;
    quality: string;
  };
  quiz: {
    title: string;
    subtitle: string;
    start: string;
    next: string;
    prev: string;
    result: string;
    restart: string;
    q1: string;
    q1_o1: string;
    q1_o2: string;
    q1_o3: string;
    q1_o4: string;
    q2: string;
    q2_o1: string;
    q2_o2: string;
    q2_o3: string;
    q3: string;
    q3_o1: string;
    q3_o2: string;
  };
  delivery: {
    title: string;
    acrossTashkent: string;
    pickup: string;
    address: string;
    priceInfo: string;
    workingHours: string;
  };
  trust: {
    clients: string;
    years: string;
    satisfaction: string;
    guarantee: string;
  };
  footer: {
    copyright: string;
  };
}
