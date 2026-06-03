'use client';

import { useEffect, useState } from 'react';
import {
  Phone, Mail, MapPin, Clock, MessageCircle, Star, ExternalLink,
  Send, CheckCircle2, AlertCircle, Navigation,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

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

interface Settings {
  [key: string]: string;
}

export default function ContactPage() {
  const [stores, setStores] = useState<Store[]>([]);
  const [settings, setSettings] = useState<Settings>({});
  const [form, setForm] = useState({ name: '', phone: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');

    const whatsapp = settings.whatsapp || '917411591979';
    const msg = encodeURIComponent(
      `Hi! I'd like to get in touch.\n\nName: ${form.name}\nPhone: ${form.phone}\nEmail: ${form.email}\nMessage: ${form.message}`
    );

    window.open(`https://wa.me/${whatsapp}?text=${msg}`, '_blank');
    setStatus('sent');
    setForm({ name: '', phone: '', email: '', message: '' });
    setTimeout(() => setStatus('idle'), 3000);
  };

  const whatsapp = settings.whatsapp || '917411591979';
  const phone = settings.phone || '07411591979';
  const email = settings.email || 'info@royalenterprises.com';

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
              Contact <span className="text-cyan-300">Us</span>
            </h1>
            <p className="text-xl text-sky-100 leading-relaxed">
              Get in touch with us for free consultation, product inquiry, or service request.
              We&apos;re here to help you get the best water purification solution.
            </p>
          </div>
        </div>
      </section>

      {/* Quick Contact */}
      <section className="py-8 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <a href={`tel:${phone}`} className="flex items-center gap-4 bg-sky-50 rounded-xl p-4 hover:bg-sky-100 transition-colors group">
              <div className="bg-sky-500 p-3 rounded-lg group-hover:bg-sky-600 transition-colors">
                <Phone className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-xs text-sky-600 font-medium">Call Us</p>
                <p className="font-semibold text-gray-900">{phone}</p>
              </div>
            </a>
            <a href={`mailto:${email}`} className="flex items-center gap-4 bg-teal-50 rounded-xl p-4 hover:bg-teal-100 transition-colors group">
              <div className="bg-teal-500 p-3 rounded-lg group-hover:bg-teal-600 transition-colors">
                <Mail className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-xs text-teal-600 font-medium">Email Us</p>
                <p className="font-semibold text-gray-900 text-sm">{email}</p>
              </div>
            </a>
            <a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 bg-green-50 rounded-xl p-4 hover:bg-green-100 transition-colors group">
              <div className="bg-green-500 p-3 rounded-lg group-hover:bg-green-600 transition-colors">
                <MessageCircle className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-xs text-green-600 font-medium">WhatsApp</p>
                <p className="font-semibold text-gray-900">Chat Now</p>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-12 md:py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Contact Form */}
            <div className="bg-white rounded-xl p-6 md:p-8 shadow-sm border border-gray-100">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Send Us a Message</h2>
              <p className="text-gray-500 text-sm mb-6">Fill the form and we&apos;ll get back to you within 24 hours</p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent text-sm"
                    placeholder="Your full name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent text-sm"
                    placeholder="Your phone number"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent text-sm"
                    placeholder="Your email (optional)"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Message *</label>
                  <textarea
                    required
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent text-sm resize-none"
                    placeholder="How can we help you?"
                  />
                </div>
                <Button
                  type="submit"
                  disabled={status === 'sending'}
                  className="w-full bg-gradient-to-r from-sky-600 to-teal-600 hover:from-sky-700 hover:to-teal-700 text-white font-semibold py-3"
                >
                  {status === 'sending' ? 'Sending...' : status === 'sent' ? (
                    <><CheckCircle2 className="mr-2 h-4 w-4" /> Sent via WhatsApp!</>
                  ) : (
                    <><Send className="mr-2 h-4 w-4" /> Send Message</>
                  )}
                </Button>
              </form>
            </div>

            {/* Store Locations */}
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Our Store Locations</h2>
                <p className="text-gray-500 text-sm mb-6">Visit any of our 3 stores in Hyderabad</p>
              </div>

              <div className="space-y-4">
                {stores.map((store) => (
                  <div
                    key={store.id}
                    className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start gap-4">
                      <div className="bg-sky-100 p-2.5 rounded-lg flex-shrink-0">
                        <MapPin className="h-5 w-5 text-sky-600" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold text-gray-900">{store.name}</h3>
                          {store.isVerified && (
                            <span className="bg-green-100 text-green-600 text-[10px] px-1.5 py-0.5 rounded-full font-medium">
                              Verified
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-gray-600 mb-2">{store.address}</p>
                        <div className="flex flex-wrap gap-3 text-sm">
                          <a href={`tel:${store.phone}`} className="flex items-center gap-1 text-sky-600 hover:text-sky-700 transition-colors">
                            <Phone className="h-3.5 w-3.5" />
                            {store.phone}
                          </a>
                          <div className="flex items-center gap-1 text-gray-500">
                            <Clock className="h-3.5 w-3.5" />
                            {store.hours}
                          </div>
                        </div>
                        <div className="flex flex-wrap gap-2 mt-3">
                          {store.googleMapUrl && (
                            <a
                              href={store.googleMapUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 bg-sky-50 text-sky-600 px-3 py-1 rounded-lg text-xs font-medium hover:bg-sky-100 transition-colors"
                            >
                              <Navigation className="h-3 w-3" />
                              Get Directions
                            </a>
                          )}
                          {store.googleReviewUrl && (
                            <a
                              href={store.googleReviewUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 bg-amber-50 text-amber-600 px-3 py-1 rounded-lg text-xs font-medium hover:bg-amber-100 transition-colors"
                            >
                              <Star className="h-3 w-3 fill-current" />
                              Leave Review
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Business Hours */}
              <div className="bg-gradient-to-br from-sky-50 to-teal-50 rounded-xl p-5 border border-sky-100">
                <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  <Clock className="h-4 w-4 text-sky-600" />
                  Business Hours
                </h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Monday - Sunday</span>
                    <span className="font-medium text-gray-900">9:00 AM - 8:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Emergency Support</span>
                    <span className="font-medium text-green-600">24/7 Available</span>
                  </div>
                </div>
              </div>

              {/* JustDial Link */}
              <a
                href={settings.justdial || '#'}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 bg-yellow-50 hover:bg-yellow-100 rounded-xl p-4 border border-yellow-200 transition-colors"
              >
                <ExternalLink className="h-5 w-5 text-yellow-600" />
                <div>
                  <p className="font-medium text-gray-900 text-sm">Find us on JustDial</p>
                  <p className="text-xs text-gray-500">Royal Enterprises, Manikonda</p>
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Map Embed */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Find Us on <span className="text-sky-600">Map</span>
          </h2>
          <div className="rounded-xl overflow-hidden shadow-sm border border-gray-200 h-80">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3808.288!2d78.4198!3d17.385!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sToli+Chowki+Hyderabad!5e0!3m2!1sen!2sin!4v1"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Royal Water Solutions Locations"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
