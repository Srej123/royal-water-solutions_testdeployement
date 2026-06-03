'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Droplets, Shield, Wrench, Award, Users, Clock, CheckCircle2,
  Star, ArrowRight, Phone, Zap, Heart, ThermometerSun,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import ProductCard from '@/components/ProductCard';

interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: string;
  originalPrice: string;
  category: string;
  images: string[];
  features: string[];
  technology: string;
  capacity: string;
  warranty: string;
  tdsRange: string;
  active: boolean;
}

interface Testimonial {
  id: string;
  name: string;
  location: string;
  rating: number;
  review: string;
  image: string;
}

interface Settings {
  [key: string]: string;
}

const whyChooseUs = [
  {
    icon: Shield,
    title: '1-Year Warranty',
    description: 'All our water purifiers come with a comprehensive 1-year warranty covering all parts and labor.',
    color: 'text-green-500',
    bg: 'bg-green-50',
  },
  {
    icon: Wrench,
    title: 'Free Installation',
    description: 'Professional installation at your doorstep, absolutely free. No hidden charges, no surprises.',
    color: 'text-sky-500',
    bg: 'bg-sky-50',
  },
  {
    icon: Award,
    title: '19+ Years Experience',
    description: 'Trusted by Hyderabad families for over 19 years. Deep expertise in water purification solutions.',
    color: 'text-amber-500',
    bg: 'bg-amber-50',
  },
  {
    icon: Users,
    title: '50,000+ Families',
    description: 'More than 50,000 happy families trust Royal Water Solutions for their drinking water needs.',
    color: 'text-purple-500',
    bg: 'bg-purple-50',
  },
  {
    icon: Clock,
    title: '24/7 Support',
    description: 'Round-the-clock customer support. We are just a call away whenever you need us.',
    color: 'text-teal-500',
    bg: 'bg-teal-50',
  },
  {
    icon: Heart,
    title: 'Genuine Parts',
    description: 'We use only genuine, certified spare parts and filters. Your health is our priority.',
    color: 'text-red-500',
    bg: 'bg-red-50',
  },
];

const technologies = [
  { name: 'RO Purification', desc: 'Reverse Osmosis removes dissolved impurities', icon: Droplets, color: 'from-sky-500 to-sky-600' },
  { name: 'UV Purification', desc: 'Ultra Violet kills 99.99% bacteria & viruses', icon: Zap, color: 'from-purple-500 to-purple-600' },
  { name: 'UF Purification', desc: 'Ultra Filtration removes suspended impurities', icon: ThermometerSun, color: 'from-teal-500 to-teal-600' },
  { name: 'TDS Controller', desc: 'Maintains essential minerals in water', icon: CheckCircle2, color: 'from-amber-500 to-amber-600' },
];

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [settings, setSettings] = useState<Settings>({});

  useEffect(() => {
    Promise.all([
      fetch('/api/products').then((r) => r.json()),
      fetch('/api/testimonials').then((r) => r.json()),
      fetch('/api/settings').then((r) => r.json()),
    ])
      .then(([p, t, s]) => {
        setProducts(p);
        setTestimonials(t);
        setSettings(s);
      })
      .catch(() => {});
  }, []);

  const featuredProducts = products.slice(0, 4);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-16 md:pt-40 md:pb-24 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-sky-600 via-sky-700 to-teal-700" />
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-teal-300 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-cyan-300 rounded-full blur-3xl" />
        </div>

        {/* Water drops decoration */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="absolute text-white/5"
              style={{
                left: `${10 + i * 16}%`,
                top: `${20 + (i % 3) * 25}%`,
                fontSize: `${60 + i * 20}px`,
                animation: `float ${3 + i}s ease-in-out infinite`,
                animationDelay: `${i * 0.5}s`,
              }}
            >
              💧
            </div>
          ))}
        </div>

        <div className="relative max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div className="text-white">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6 text-sm">
                <CheckCircle2 className="h-4 w-4 text-green-400" />
                <span>Free Installation | 1-Year Warranty</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                Pure Water,
                <br />
                <span className="text-cyan-300">Healthy Life</span>
              </h1>
              <p className="text-lg md:text-xl text-sky-100 mb-8 max-w-lg leading-relaxed">
                Hyderabad&apos;s most trusted water purifier company. Serving {settings.families || '50,000+'} families
                with RO, UV & UF water purifiers for over {settings.experience || '19'} years.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/products">
                  <Button size="lg" className="bg-white text-sky-700 hover:bg-sky-50 font-semibold shadow-xl hover:shadow-2xl transition-all text-base px-8">
                    View Products <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <a href={`https://wa.me/${settings.whatsapp || '917411591979'}?text=${encodeURIComponent('Hi! I need a water purifier. Please share details.')}`}>
                  <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 font-semibold text-base px-8">
                    💬 WhatsApp Us
                  </Button>
                </a>
              </div>

              {/* Trust badges */}
              <div className="flex flex-wrap gap-4 mt-8">
                {[
                  { icon: Shield, text: '1-Year Warranty' },
                  { icon: Wrench, text: 'Free Installation' },
                  { icon: Clock, text: '24/7 Support' },
                ].map((badge) => (
                  <div key={badge.text} className="flex items-center gap-2 text-sky-200 text-sm">
                    <badge.icon className="h-4 w-4" />
                    <span>{badge.text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Hero Visual */}
            <div className="hidden lg:flex justify-center">
              <div className="relative">
                <div className="w-80 h-80 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/20">
                  <div className="w-64 h-64 bg-white/10 rounded-full flex items-center justify-center border border-white/10">
                    <div className="text-center">
                      <Droplets className="h-24 w-24 text-cyan-300 mx-auto mb-3" />
                      <p className="text-white text-xl font-bold">RO + UV + UF</p>
                      <p className="text-sky-200 text-sm">Advanced Purification</p>
                    </div>
                  </div>
                </div>
                {/* Floating badges */}
                <div className="absolute -top-4 -right-4 bg-green-500 text-white px-3 py-1.5 rounded-full text-sm font-medium shadow-lg animate-bounce">
                  Free Install
                </div>
                <div className="absolute -bottom-2 -left-4 bg-amber-500 text-white px-3 py-1.5 rounded-full text-sm font-medium shadow-lg">
                  Starting ₹7,499
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Wave divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 40L48 36C96 32 192 24 288 28C384 32 480 48 576 52C672 56 768 48 864 40C960 32 1056 24 1152 28C1248 32 1344 48 1392 56L1440 64V80H0V40Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
              Why Choose <span className="text-sky-600">Royal Water Solutions</span>?
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              With over {settings.experience || '19'} years of experience, we are Hyderabad&apos;s most trusted name in water purification.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyChooseUs.map((item) => (
              <div
                key={item.title}
                className="group bg-white border border-gray-100 rounded-xl p-6 hover:shadow-lg hover:border-sky-100 transition-all duration-300"
              >
                <div className={`${item.bg} w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <item.icon className={`h-6 w-6 ${item.color}`} />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Purification Technologies */}
      <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
              Advanced <span className="text-teal-600">Purification</span> Technologies
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              Our purifiers use multiple stages of purification to ensure every drop is safe and healthy.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {technologies.map((tech) => (
              <div key={tech.name} className="text-center group">
                <div className={`bg-gradient-to-br ${tech.color} w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-lg group-hover:shadow-xl group-hover:scale-110 transition-all`}>
                  <tech.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="font-semibold text-gray-900 text-sm mb-1">{tech.name}</h3>
                <p className="text-xs text-gray-500">{tech.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                Our <span className="text-sky-600">Products</span>
              </h2>
              <p className="text-gray-500">Best-selling water purifiers for every need and budget</p>
            </div>
            <Link href="/products" className="hidden sm:flex items-center text-sky-600 hover:text-sky-700 font-medium text-sm group">
              View All <ArrowRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="text-center mt-8 sm:hidden">
            <Link href="/products">
              <Button variant="outline" className="border-sky-200 text-sky-600 hover:bg-sky-50">
                View All Products <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-r from-sky-600 to-teal-600 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: settings.experience || '19', suffix: '+', label: 'Years Experience' },
              { value: settings.families || '50,000', suffix: '+', label: 'Happy Families' },
              { value: '3', suffix: '', label: 'Store Locations' },
              { value: '24/7', suffix: '', label: 'Customer Support' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl md:text-4xl font-bold mb-1">
                  {stat.value}<span className="text-cyan-300">{stat.suffix}</span>
                </div>
                <p className="text-sky-200 text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
              What Our <span className="text-sky-600">Customers</span> Say
            </h2>
            <p className="text-gray-500">Trusted by thousands of families across Hyderabad</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.slice(0, 3).map((t) => (
              <div key={t.id} className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow border border-gray-100">
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 text-amber-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">&ldquo;{t.review}&rdquo;</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-sky-500 to-teal-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-medium text-gray-900 text-sm">{t.name}</p>
                    <p className="text-xs text-gray-500">{t.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/testimonials">
              <Button variant="outline" className="border-sky-200 text-sky-600 hover:bg-sky-50">
                Read More Reviews <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="bg-gradient-to-br from-sky-600 to-teal-600 rounded-2xl p-8 md:p-12 text-white relative overflow-hidden">
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 right-0 w-48 h-48 bg-white rounded-full blur-3xl" />
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-cyan-300 rounded-full blur-3xl" />
            </div>
            <div className="relative">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Ready for Pure, Safe Water?
              </h2>
              <p className="text-sky-100 text-lg mb-8 max-w-lg mx-auto">
                Get a free consultation and find the perfect water purifier for your family.
                Free installation on all products!
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <a href={`tel:${settings.phone || '07411591979'}`}>
                  <Button size="lg" className="bg-white text-sky-700 hover:bg-sky-50 font-semibold shadow-xl text-base px-8">
                    <Phone className="mr-2 h-4 w-4" />
                    Call Now
                  </Button>
                </a>
                <a href={`https://wa.me/${settings.whatsapp || '917411591979'}?text=${encodeURIComponent('Hi! I want to know about water purifiers.')}`}>
                  <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 font-semibold text-base px-8">
                    💬 WhatsApp Us
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
      `}</style>
    </div>
  );
}
