import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Water Purifiers - RO, UV, UF Systems | Royal Water Solutions Hyderabad',
  description: 'Shop the best RO, UV & UF water purifiers in Hyderabad. Starting from ₹7,499 with free installation & 1-year warranty. NOVA UltraSmart, Royal RO Elite, UV Pro, Alkaline RO & more.',
  keywords: ['RO water purifier price', 'UV water purifier', 'UF water purifier', 'best water purifier Hyderabad', 'RO purifier online', 'water purifier deals'],
  openGraph: {
    title: 'Water Purifiers - Royal Water Solutions',
    description: 'Best RO, UV & UF water purifiers in Hyderabad. Free installation, 1-year warranty.',
  },
};

export default function ProductsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
