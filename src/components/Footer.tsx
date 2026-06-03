'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Droplets, Phone, Mail, MapPin, Star, ExternalLink, Clock } from 'lucide-react';

interface Store {
  id: string;
  name: string;
  phone: string;
  address: string;
  googleMapUrl: string;
  googleReviewUrl: string;
  hours: string;
  isVerified: boolean;
}

export default function Footer() {
  const [stores, setStores] = useState<Store[]>([]);
  const [settings, setSettings] = useState<Record<string, string>>({});

  useEffect(() => {
    Promise.all([
      fetch('/api/stores').then((r) => r.json()),
      fetch('/api/settings').then((r) => r.json()),
    ])
      .then(([s, st]) => {
        setStores(s);
        setSettings(st);
      })
      .catch(() => {});
  }, []);

  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-gradient-to-br from-sky-500 to-teal-500 p-1.5 rounded-lg overflow-hidden">
                <img src="/logo-icon.png" alt="Royal Water Solutions" className="h-6 w-6 object-contain" />
              </div>
              <div>
                <h3 className="text-white font-bold text-lg">{settings.companyName || 'Royal Water Solutions'}</h3>
                <p className="text-xs text-sky-400">{settings.tagline || 'Pure Water, Healthy Life'}</p>
              </div>
            </div>
            <p className="text-sm text-gray-400 mb-4 leading-relaxed">
              Hyderabad&apos;s trusted water purifier company with {settings.experience || '19'}+ years of experience.
              Serving {settings.families || '50,000+'} families with pure, safe drinking water.
            </p>
            <div className="flex flex-col gap-2 text-sm">
              <a href={`tel:${settings.phone || '07411591979'}`} className="flex items-center gap-2 hover:text-sky-400 transition-colors">
                <Phone className="h-4 w-4 text-sky-400" />
                {settings.phone || '07411591979'}
              </a>
              <a href={`mailto:${settings.email || 'info@royalenterprises.com'}`} className="flex items-center gap-2 hover:text-sky-400 transition-colors">
                <Mail className="h-4 w-4 text-sky-400" />
                {settings.email || 'info@royalenterprises.com'}
              </a>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-sky-400" />
                {settings.hours || 'Mon-Sun 9AM-8PM'}
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              {[
                { href: '/', label: 'Home' },
                { href: '/about', label: 'About Us' },
                { href: '/products', label: 'Products' },
                { href: '/testimonials', label: 'Testimonials' },
                { href: '/contact', label: 'Contact Us' },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-sky-400 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <h4 className="text-white font-semibold mt-6 mb-3">Product Categories</h4>
            <ul className="space-y-2 text-sm">
              {[
                { href: '/products?category=ro-systems', label: 'RO Systems' },
                { href: '/products?category=uv-systems', label: 'UV Systems' },
                { href: '/products?category=uf-systems', label: 'UF Systems' },
                { href: '/products?category=amc-plans', label: 'AMC Plans' },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-sky-400 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Store Locations */}
          <div>
            <h4 className="text-white font-semibold mb-4">Our Stores</h4>
            <div className="space-y-4">
              {stores.map((store) => (
                <div key={store.id} className="text-sm">
                  <div className="flex items-center gap-1.5 mb-1">
                    <MapPin className="h-3.5 w-3.5 text-sky-400 flex-shrink-0" />
                    <span className="text-white font-medium">{store.name}</span>
                    {store.isVerified && (
                      <span className="bg-green-500/20 text-green-400 text-[10px] px-1.5 py-0.5 rounded-full">
                        Verified
                      </span>
                    )}
                  </div>
                  <p className="text-gray-400 text-xs ml-5 leading-relaxed">{store.address}</p>
                  <div className="flex gap-3 ml-5 mt-1">
                    <a href={`tel:${store.phone}`} className="text-xs text-sky-400 hover:text-sky-300 transition-colors">
                      {store.phone}
                    </a>
                    {store.googleReviewUrl && (
                      <a
                        href={store.googleReviewUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-yellow-400 hover:text-yellow-300 flex items-center gap-0.5 transition-colors"
                      >
                        <Star className="h-3 w-3 fill-current" /> Review
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Reviews & Support */}
          <div>
            <h4 className="text-white font-semibold mb-4">Reviews & Support</h4>
            <div className="space-y-3 text-sm">
              <a
                href="https://g.page/r/CbhhZS6G0ltzEBM/review"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-sky-400 transition-colors"
              >
                <Star className="h-4 w-4 text-yellow-400 fill-current" />
                Review Toli Chowki Store
                <ExternalLink className="h-3 w-3" />
              </a>
              <a
                href="https://g.page/r/CSltVgvlLcMQEBM/review"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-sky-400 transition-colors"
              >
                <Star className="h-4 w-4 text-yellow-400 fill-current" />
                Review Manikonda Store
                <ExternalLink className="h-3 w-3" />
              </a>
              <a
                href={settings.justdial || '#'}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-sky-400 transition-colors"
              >
                <ExternalLink className="h-4 w-4 text-yellow-400" />
                Find us on JustDial
              </a>
            </div>

            <h4 className="text-white font-semibold mt-6 mb-3">We Accept</h4>
            <p className="text-xs text-gray-400">Cash, UPI, Cards, Bank Transfer</p>

            <div className="mt-4">
              <a
                href={`https://wa.me/${settings.whatsapp || '917411591979'}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm transition-colors"
              >
                💬 Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-gray-500">
          <p>© {new Date().getFullYear()} {settings.companyName || 'Royal Water Solutions'}. All rights reserved.</p>
          <p>Hyderabad&apos;s #1 Water Purifier Company | Free Installation | 1-Year Warranty</p>
        </div>
      </div>
    </footer>
  );
}
