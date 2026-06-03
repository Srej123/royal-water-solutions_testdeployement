'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import { Menu, X, Droplets, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/products', label: 'Products' },
  { href: '/testimonials', label: 'Testimonials' },
  { href: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [settings, setSettings] = useState<Record<string, string>>({});
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    fetch('/api/settings')
      .then((res) => res.json())
      .then(setSettings)
      .catch(() => {});
  }, []);

  const isAdmin = searchParams.get('key') === 'royal2026';

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-lg border-b border-sky-100'
          : 'bg-white shadow-sm'
      }`}
    >
      {/* Top Bar */}
      <div className="bg-gradient-to-r from-sky-600 to-teal-600 text-white text-xs sm:text-sm">
        <div className="max-w-7xl mx-auto px-4 py-1.5 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <a href={`tel:${settings.phone || '07411591979'}`} className="flex items-center gap-1 hover:text-sky-200 transition-colors">
              <Phone className="h-3 w-3" />
              <span className="hidden sm:inline">{settings.phone || '07411591979'}</span>
            </a>
            <span className="hidden md:inline">{settings.hours || 'Mon-Sun 9AM-8PM'}</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden sm:inline">Free Installation | 1-Year Warranty</span>
            <a
              href={`https://wa.me/${settings.whatsapp || '917411591979'}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-500 hover:bg-green-600 px-2 py-0.5 rounded text-xs font-medium transition-colors"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <nav className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="bg-gradient-to-br from-sky-500 to-teal-500 p-1.5 rounded-lg group-hover:shadow-lg transition-shadow overflow-hidden">
              <img src="/logo-icon.png" alt="Royal Water Solutions" className="h-7 w-7 object-contain" />
            </div>
            <div>
              <h1 className="text-lg sm:text-xl font-bold bg-gradient-to-r from-sky-600 to-teal-600 bg-clip-text text-transparent">
                {settings.companyName || 'Royal Water Solutions'}
              </h1>
              <p className="text-[10px] sm:text-xs text-gray-500 -mt-0.5">{settings.tagline || 'Pure Water, Healthy Life'}</p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                  pathname === link.href
                    ? 'bg-sky-50 text-sky-700'
                    : 'text-gray-600 hover:text-sky-600 hover:bg-sky-50/50'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link href="/contact">
              <Button className="ml-2 bg-gradient-to-r from-sky-600 to-teal-600 hover:from-sky-700 hover:to-teal-700 text-white shadow-md hover:shadow-lg transition-all">
                Get Free Quote
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-lg hover:bg-sky-50 text-gray-600 transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isOpen && (
          <div className="lg:hidden mt-3 pb-3 border-t border-sky-100 pt-3 animate-in slide-in-from-top-2 duration-200">
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
                    pathname === link.href
                      ? 'bg-sky-50 text-sky-700'
                      : 'text-gray-600 hover:text-sky-600 hover:bg-sky-50/50'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Link href="/contact" onClick={() => setIsOpen(false)}>
                <Button className="w-full mt-2 bg-gradient-to-r from-sky-600 to-teal-600 hover:from-sky-700 hover:to-teal-700 text-white">
                  Get Free Quote
                </Button>
              </Link>
            </div>
          </div>
        )}
      </nav>

      {/* Admin Indicator */}
      {isAdmin && (
        <div className="bg-amber-500 text-white text-center text-xs py-1 font-medium">
          Admin Mode — You have special access
        </div>
      )}
    </header>
  );
}
