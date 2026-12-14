import { formatPrice, type GarmentPrice } from '../data/pricing';

const pageLang = () => (document.documentElement.lang.startsWith('hi') ? 'hi' : 'en');

export interface EstimateLine { p: GarmentPrice; n: number; line: number }

// In-memory selection shared by the calculator and the pickup request (never persisted).
const state: { lines: EstimateLine[] } = { lines: [] };

export const setEstimate = (lines: EstimateLine[]) => {
  state.lines = lines;
  document.dispatchEvent(new CustomEvent('rk:estimate'));
};
export const getEstimate = () => {
  const lines = state.lines;
  return { lines, units: lines.reduce((a, l) => a + l.n, 0), total: lines.reduce((a, l) => a + l.line, 0) };
};
export const lineText = (l: EstimateLine) => `• ${l.p.name[pageLang()]} × ${l.n} — ${formatPrice(l.line)}`;
