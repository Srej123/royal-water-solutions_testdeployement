import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Customer Reviews - Royal Water Solutions | Trusted by 50,000+ Families',
  description: 'Read genuine customer reviews of Royal Water Solutions. Trusted by 50,000+ families across Hyderabad for water purifiers, installation & service. 4.9 star Google rating.',
  keywords: ['Royal Water Solutions reviews', 'water purifier reviews Hyderabad', 'customer testimonials', 'Google reviews water purifier'],
  openGraph: {
    title: 'Customer Reviews - Royal Water Solutions',
    description: 'Read what 50,000+ happy families say about Royal Water Solutions.',
  },
};

export default function TestimonialsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
