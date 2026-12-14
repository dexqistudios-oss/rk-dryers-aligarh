export type GarmentCategory = 'everyday' | 'womens' | 'formal' | 'winter' | 'home';

// Display order of calculator groups; labels live in src/i18n (calc.cat.*).
export const categories: GarmentCategory[] = ['everyday', 'womens', 'formal', 'winter', 'home'];
export type PricingUnit = 'piece' | 'set' | 'pair';

export interface GarmentPrice {
  id: string;
  name: { en: string; hi: string };
  category: GarmentCategory;
  startingPrice: number;
  unit: PricingUnit;
  image: string | null;
  order: number;
  available: boolean;
}

export const currency = 'INR';

export const pricing: GarmentPrice[] = [
  { id: 't-shirt', name: { en: 'T-shirt', hi: 'टी-शर्ट' }, category: 'everyday', startingPrice: 50, unit: 'piece', image: null, order: 1, available: true },
  { id: 'blouse', name: { en: 'Blouse', hi: 'ब्लाउज़' }, category: 'womens', startingPrice: 50, unit: 'piece', image: null, order: 2, available: true },
  { id: 'shirt', name: { en: 'Shirt', hi: 'शर्ट' }, category: 'everyday', startingPrice: 70, unit: 'piece', image: null, order: 3, available: true },
  { id: 'jeans', name: { en: 'Jeans', hi: 'जींस' }, category: 'everyday', startingPrice: 70, unit: 'piece', image: null, order: 4, available: true },
  { id: 'towel', name: { en: 'Towel', hi: 'तौलिया' }, category: 'home', startingPrice: 100, unit: 'piece', image: null, order: 5, available: true },
  { id: 'curtain', name: { en: 'Curtain', hi: 'पर्दा' }, category: 'home', startingPrice: 100, unit: 'piece', image: null, order: 6, available: true },
  { id: 'bedsheet', name: { en: 'Bedsheet', hi: 'चादर' }, category: 'home', startingPrice: 100, unit: 'piece', image: null, order: 7, available: true },
  { id: 'shirt-trousers', name: { en: 'Shirt and trousers', hi: 'शर्ट और पतलून' }, category: 'everyday', startingPrice: 150, unit: 'set', image: null, order: 8, available: true },
  { id: 'half-jacket', name: { en: 'Half jacket', hi: 'हाफ़ जैकेट' }, category: 'winter', startingPrice: 150, unit: 'piece', image: null, order: 9, available: true },
  { id: 'kurta-pyjama', name: { en: 'Kurta pyjama', hi: 'कुर्ता पजामा' }, category: 'everyday', startingPrice: 150, unit: 'set', image: null, order: 10, available: true },
  { id: 'gown', name: { en: 'Gown', hi: 'गाउन' }, category: 'womens', startingPrice: 150, unit: 'piece', image: null, order: 11, available: true },
  { id: 'jacket', name: { en: 'Jacket', hi: 'जैकेट' }, category: 'winter', startingPrice: 200, unit: 'piece', image: null, order: 12, available: true },
  { id: 'coat', name: { en: 'Coat', hi: 'कोट' }, category: 'formal', startingPrice: 200, unit: 'piece', image: null, order: 13, available: true },
  { id: 'suit', name: { en: 'Suit', hi: 'सूट' }, category: 'formal', startingPrice: 200, unit: 'piece', image: null, order: 14, available: true },
  { id: 'saree', name: { en: 'Saree', hi: 'साड़ी' }, category: 'womens', startingPrice: 200, unit: 'piece', image: null, order: 15, available: true },
  { id: 'sherwani', name: { en: 'Sherwani', hi: 'शेरवानी' }, category: 'formal', startingPrice: 300, unit: 'piece', image: null, order: 16, available: true },
  { id: 'single-blanket', name: { en: 'Single blanket', hi: 'सिंगल कंबल' }, category: 'home', startingPrice: 300, unit: 'piece', image: null, order: 17, available: true },
  { id: 'three-piece-suit', name: { en: 'Three-piece suit', hi: 'थ्री-पीस सूट' }, category: 'formal', startingPrice: 350, unit: 'set', image: null, order: 18, available: true },
  { id: 'double-blanket', name: { en: 'Double blanket', hi: 'डबल कंबल' }, category: 'home', startingPrice: 400, unit: 'piece', image: null, order: 19, available: true },
  { id: 'lehenga', name: { en: 'Lehenga', hi: 'लहंगा' }, category: 'womens', startingPrice: 400, unit: 'piece', image: null, order: 20, available: true },
];

export const getItem = (id: string) => pricing.find((p) => p.id === id);

export const getCatalogue = () => pricing.filter((p) => p.available).sort((a, b) => a.order - b.order);

export const formatPrice = (amount: number) => `₹${amount.toLocaleString('en-IN')}`;

export const MAX_QTY = 99;

export const clampQty = (n: number) => (Number.isFinite(n) ? Math.min(MAX_QTY, Math.max(0, Math.floor(n))) : 0);
