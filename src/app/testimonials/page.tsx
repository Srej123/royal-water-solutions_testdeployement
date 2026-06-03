'use client';

import { useEffect, useState } from 'react';
import { Star, ExternalLink, Quote, MessageCircle } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

interface Testimonial {
  id: string;
  name: string;
  location: string;
  rating: number;
  review: string;
  image: string;
}

const googleReviewLinks = [
  {
    store: 'Toli Chowki Store',
    url: 'https://g.page/r/CbhhZS6G0ltzEBM/review',
    verified: true,
  },
  {
    store: 'Manikonda Store',
    url: 'https://g.page/r/CSltVgvlLcMQEBM/review',
    verified: true,
  },
];

export default function TestimonialsPage() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [settings, setSettings] = useState<Record<string, string>>({});

  useEffect(() => {
    Promise.all([
      fetch('/api/testimonials').then((r) => r.json()),
      fetch('/api/settings').then((r) => r.json()),
    ])
      .then(([t, s]) => {
        setTestimonials(t);
        setSettings(s);
      })
      .catch(() => {});
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-sky-600 via-sky-700 to-teal-700 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 right-20 w-64 h-64 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-10 left-10 w-48 h-48 bg-cyan-300 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Customer <span className="text-cyan-300">Reviews</span>
            </h1>
            <p className="text-xl text-sky-100 leading-relaxed">
              Don&apos;t just take our word for it. Hear what our {settings.families || '50,000+'} happy customers
              across Hyderabad have to say about Royal Water Solutions.
            </p>
          </div>
        </div>
      </section>

      {/* Rating Overview */}
      <section className="py-8 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center gap-6 justify-center">
            <div className="text-center md:text-left">
              <div className="flex items-center gap-2 justify-center md:justify-start">
                <span className="text-4xl font-bold text-gray-900">4.9</span>
                <div>
                  <div className="flex gap-0.5">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} className="h-4 w-4 text-amber-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-xs text-gray-500">Based on Google Reviews</p>
                </div>
              </div>
            </div>
            <div className="flex gap-3">
              {googleReviewLinks.map((link) => (
                <a
                  key={link.store}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-amber-50 hover:bg-amber-100 text-amber-700 px-4 py-2 rounded-lg text-sm font-medium transition-colors border border-amber-200"
                >
                  <Star className="h-4 w-4 fill-current" />
                  Review {link.store}
                  <ExternalLink className="h-3 w-3" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-12 md:py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div
                key={t.id}
                className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow border border-gray-100"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-1">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 text-amber-400 fill-current" />
                    ))}
                    {[...Array(5 - t.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 text-gray-200" />
                    ))}
                  </div>
                  <Quote className="h-6 w-6 text-sky-100" />
                </div>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">&ldquo;{t.review}&rdquo;</p>
                <div className="flex items-center gap-3 pt-3 border-t border-gray-100">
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

          {testimonials.length === 0 && (
            <div className="text-center py-20">
              <MessageCircle className="h-16 w-16 text-sky-200 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No reviews yet</h3>
              <p className="text-gray-500">Be the first to share your experience!</p>
            </div>
          )}
        </div>
      </section>

      {/* Leave a Review CTA */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="bg-gradient-to-br from-sky-50 to-teal-50 rounded-2xl p-8 md:p-12 border border-sky-100">
            <Star className="h-12 w-12 text-amber-400 fill-current mx-auto mb-4" />
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
              Share Your Experience
            </h2>
            <p className="text-gray-500 mb-6 max-w-lg mx-auto">
              Loved our service? Help others make the right choice by leaving a review on Google.
              Your feedback means the world to us!
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              {googleReviewLinks.map((link) => (
                <a
                  key={link.store}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button className="bg-amber-500 hover:bg-amber-600 text-white font-semibold">
                    <Star className="mr-2 h-4 w-4 fill-current" />
                    Review {link.store}
                  </Button>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
