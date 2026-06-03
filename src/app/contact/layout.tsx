import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Us - Royal Water Solutions | 3 Stores in Hyderabad',
  description: 'Contact Royal Water Solutions for water purifiers, installation & service. 3 stores in Toli Chowki, Kukatpally & Manikonda. Call 07411591979 or WhatsApp for free consultation.',
  keywords: ['contact Royal Water Solutions', 'water purifier store Hyderabad', 'Toli Chowki water purifier', 'Kukatpally water purifier', 'Manikonda water purifier'],
  openGraph: {
    title: 'Contact Royal Water Solutions',
    description: '3 stores in Hyderabad. Free consultation, installation & support.',
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
