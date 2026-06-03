'use client';

import { useEffect, useState } from 'react';
import {
  Droplets, Shield, Award, Users, Clock, CheckCircle2,
  Target, Eye, Heart, MapPin, Phone, Star, Leaf,
} from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

interface Settings {
  [key: string]: string;
}

const milestones = [
  { year: '2005', title: 'Founded in Hyderabad', desc: 'Royal Enterprises started its journey from Toli Chowki with a vision to provide pure water to every household.' },
  { year: '2010', title: '5,000 Families Served', desc: 'Crossed the 5,000 families milestone, becoming one of the most trusted water purifier dealers in the city.' },
  { year: '2015', title: 'Second Store Opening', desc: 'Expanded to Kukatpally, bringing our services closer to customers in the western part of Hyderabad.' },
  { year: '2018', title: '25,000+ Families', desc: 'Quarter century milestone! Over 25,000 families trusted us for their water purification needs.' },
  { year: '2020', title: 'Manikonda Store', desc: 'Opened our third store in Manikonda/Shaikpet area, further expanding our reach in Hyderabad.' },
  { year: '2024', title: '50,000+ Families', desc: 'Celebrating 50,000+ happy families! A testament to our commitment to quality and service.' },
];

const certifications = [
  { name: 'ISO 9001:2015', desc: 'Quality Management System Certified', icon: Shield },
  { name: 'BIS Approved', desc: 'Bureau of Indian Standards Approved Products', icon: CheckCircle2 },
  { name: 'NSF Certified', desc: 'International Public Health Standards', icon: Award },
  { name: 'Eco-Friendly', desc: 'Committed to sustainable water solutions', icon: Leaf },
];

const team = [
  { role: 'Sales & Consultation', desc: 'Expert guidance to help you choose the right purifier for your water source and family size.' },
  { role: 'Installation Team', desc: 'Professional installation at your doorstep, ensuring optimal setup and performance.' },
  { role: 'Service Technicians', desc: 'Certified technicians for maintenance, filter replacement, and repairs.' },
  { role: 'Customer Support', desc: '24/7 customer support team ready to assist you anytime, anywhere.' },
];

export default function AboutPage() {
  const [settings, setSettings] = useState<Settings>({});

  useEffect(() => {
    fetch('/api/settings')
      .then((r) => r.json())
      .then(setSettings)
      .catch(() => {});
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-sky-600 via-sky-700 to-teal-700 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 right-20 w-64 h-64 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-10 left-10 w-48 h-48 bg-cyan-300 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              About <span className="text-cyan-300">Royal Water Solutions</span>
            </h1>
            <p className="text-xl text-sky-100 leading-relaxed">
              For over {settings.experience || '19'} years, we have been on a mission to provide every household in Hyderabad
              with access to pure, safe, and healthy drinking water.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Our <span className="text-sky-600">Story</span>
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Royal Water Solutions (Royal Enterprises) was founded in 2005 with a simple yet powerful vision —
                  to ensure every family in Hyderabad has access to pure, safe drinking water. What started as a small
                  store in Toli Chowki has grown into one of Hyderabad&apos;s most trusted water purifier companies.
                </p>
                <p>
                  Over the past {settings.experience || '19'} years, we have served more than {settings.families || '50,000'} families
                  across Hyderabad. Our commitment to quality, genuine parts, and exceptional customer service has made
                  us the preferred choice for water purification solutions.
                </p>
                <p>
                  Today, with 3 conveniently located stores in Toli Chowki, Kukatpally, and Manikonda, we are closer
                  to our customers than ever. Our team of certified technicians provides free installation, regular
                  maintenance through AMC plans, and 24/7 support.
                </p>
                <p>
                  We are authorized dealers of leading water purifier brands and offer a wide range of RO, UV, and UF
                  purification systems to suit every water source and budget. Every product we sell comes with a
                  1-year warranty and free installation — because your health is our priority.
                </p>
              </div>
            </div>
            <div className="space-y-6">
              {/* Stats Cards */}
              <div className="grid grid-cols-2 gap-4">
                {[
                  { value: settings.experience || '19', suffix: '+', label: 'Years Experience', icon: Clock, color: 'sky' },
                  { value: settings.families || '50K', suffix: '+', label: 'Happy Families', icon: Users, color: 'teal' },
                  { value: '3', suffix: '', label: 'Store Locations', icon: MapPin, color: 'purple' },
                  { value: '24/7', suffix: '', label: 'Customer Support', icon: Phone, color: 'amber' },
                ].map((stat) => (
                  <div key={stat.label} className="bg-gradient-to-br from-gray-50 to-white border border-gray-100 rounded-xl p-5 text-center hover:shadow-md transition-shadow">
                    <stat.icon className={`h-6 w-6 text-${stat.color}-500 mx-auto mb-2`} />
                    <div className="text-2xl font-bold text-gray-900">
                      {stat.value}<span className="text-sky-500">{stat.suffix}</span>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">{stat.label}</p>
                  </div>
                ))}
              </div>

              {/* Mission & Vision */}
              <div className="space-y-4">
                <div className="bg-sky-50 rounded-xl p-5 border border-sky-100">
                  <div className="flex items-center gap-2 mb-2">
                    <Target className="h-5 w-5 text-sky-600" />
                    <h3 className="font-semibold text-sky-900">Our Mission</h3>
                  </div>
                  <p className="text-sm text-sky-700 leading-relaxed">
                    To provide affordable, reliable, and advanced water purification solutions to every household,
                    ensuring access to safe drinking water for all.
                  </p>
                </div>
                <div className="bg-teal-50 rounded-xl p-5 border border-teal-100">
                  <div className="flex items-center gap-2 mb-2">
                    <Eye className="h-5 w-5 text-teal-600" />
                    <h3 className="font-semibold text-teal-900">Our Vision</h3>
                  </div>
                  <p className="text-sm text-teal-700 leading-relaxed">
                    To be the most trusted water purification company in India, known for quality products,
                    exceptional service, and unwavering commitment to customer health.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Journey Timeline */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
              Our <span className="text-sky-600">Journey</span>
            </h2>
            <p className="text-gray-500">Key milestones in our {settings.experience || '19'}-year journey</p>
          </div>
          <div className="relative">
            {/* Timeline line */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-sky-200 transform -translate-x-1/2" />
            <div className="space-y-8">
              {milestones.map((m, i) => (
                <div key={m.year} className={`relative flex flex-col md:flex-row items-center gap-4 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  <div className={`flex-1 ${i % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                    <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 max-w-md mx-auto md:mx-0">
                      <span className="text-sky-600 font-bold text-lg">{m.year}</span>
                      <h3 className="font-semibold text-gray-900 mt-1">{m.title}</h3>
                      <p className="text-sm text-gray-500 mt-1">{m.desc}</p>
                    </div>
                  </div>
                  <div className="hidden md:flex w-8 h-8 bg-gradient-to-br from-sky-500 to-teal-500 rounded-full items-center justify-center z-10 flex-shrink-0">
                    <Droplets className="h-4 w-4 text-white" />
                  </div>
                  <div className="flex-1" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
              <span className="text-teal-600">Certifications</span> & Standards
            </h2>
            <p className="text-gray-500">Our products meet the highest quality and safety standards</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {certifications.map((cert) => (
              <div key={cert.name} className="text-center bg-gradient-to-br from-gray-50 to-white border border-gray-100 rounded-xl p-6 hover:shadow-md transition-shadow">
                <div className="bg-teal-50 w-14 h-14 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <cert.icon className="h-7 w-7 text-teal-600" />
                </div>
                <h3 className="font-semibold text-gray-900 text-sm mb-1">{cert.name}</h3>
                <p className="text-xs text-gray-500">{cert.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Team */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
              Our <span className="text-sky-600">Team</span>
            </h2>
            <p className="text-gray-500">Dedicated professionals committed to your health and satisfaction</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member) => (
              <div key={member.role} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 text-center hover:shadow-md transition-shadow">
                <div className="bg-gradient-to-br from-sky-500 to-teal-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="h-8 w-8 text-white" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{member.role}</h3>
                <p className="text-sm text-gray-500">{member.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-sky-600 to-teal-600 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Join Our Family</h2>
          <p className="text-sky-100 text-lg mb-8 max-w-lg mx-auto">
            Experience the Royal Water Solutions difference. Pure water, excellent service, and a commitment to your health.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/products">
              <Button size="lg" className="bg-white text-sky-700 hover:bg-sky-50 font-semibold text-base px-8">
                Browse Products
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 font-semibold text-base px-8">
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
