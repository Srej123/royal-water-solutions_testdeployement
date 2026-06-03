import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Us - Royal Water Solutions | 19+ Years of Pure Water Service in Hyderabad',
  description: 'Learn about Royal Water Solutions - Hyderabad\'s trusted water purifier company with 19+ years of experience, serving 50,000+ families. 3 stores across Hyderabad with certified technicians.',
  keywords: ['about Royal Water Solutions', 'Royal Enterprises Hyderabad', 'water purifier company history', 'trusted water purifier dealer'],
  openGraph: {
    title: 'About Royal Water Solutions - 19+ Years of Excellence',
    description: 'Hyderabad\'s trusted water purifier company serving 50,000+ families for 19+ years.',
  },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
