'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import {
  Shield, Wrench, CheckCircle2, ArrowLeft, Phone, Star,
  Droplets, Award, Truck, MessageCircle,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import ImageCarousel from '@/components/ImageCarousel';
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
  videoUrl: string;
  features: string[];
  specs: Record<string, string>;
  technology: string;
  capacity: string;
  warranty: string;
  tdsRange: string;
  active: boolean;
}

interface Settings {
  [key: string]: string;
}

const categoryLabels: Record<string, string> = {
  'ro-systems': 'RO System',
  'uv-systems': 'UV System',
  'uf-systems': 'UF System',
  'accessories': 'Accessories',
  'amc-plans': 'AMC Plan',
};

export default function ProductDetailPage() {
  const params = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [related, setRelated] = useState<Product[]>([]);
  const [settings, setSettings] = useState<Settings>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!params.id) return;
    Promise.all([
      fetch(`/api/products/${params.id}`).then((r) => r.json()),
      fetch('/api/products').then((r) => r.json()),
      fetch('/api/settings').then((r) => r.json()),
    ])
      .then(([p, all, s]) => {
        setProduct(p);
        setSettings(s);
        setRelated(all.filter((item: Product) => item.id !== p.id && item.category === p.category).slice(0, 4));
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [params.id]);

  if (loading) {
    return (
      <div className="min-h-screen pt-32 flex items-center justify-center">
        <div className="text-center">
          <Droplets className="h-12 w-12 text-sky-400 animate-pulse mx-auto mb-4" />
          <p className="text-gray-500">Loading product details...</p>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen pt-32 flex items-center justify-center">
        <div className="text-center">
          <Droplets className="h-16 w-16 text-sky-200 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Product Not Found</h2>
          <p className="text-gray-500 mb-4">The product you are looking for doesn&apos;t exist.</p>
          <Link href="/products">
            <Button>Browse Products</Button>
          </Link>
        </div>
      </div>
    );
  }

  const discount = product.originalPrice
    ? Math.round(((parseInt(product.originalPrice) - parseInt(product.price)) / parseInt(product.originalPrice)) * 100)
    : 0;

  const whatsapp = settings.whatsapp || '917411591979';
  const whatsappMsg = encodeURIComponent(`Hi! I am interested in ${product.name} (₹${parseInt(product.price).toLocaleString('en-IN')}). Please share more details.`);

  return (
    <div className="min-h-screen">
      {/* Breadcrumb */}
      <section className="pt-28 pb-4 bg-gray-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Link href="/" className="hover:text-sky-600 transition-colors">Home</Link>
            <span>/</span>
            <Link href="/products" className="hover:text-sky-600 transition-colors">Products</Link>
            <span>/</span>
            <span className="text-gray-900 font-medium truncate">{product.name}</span>
          </div>
        </div>
      </section>

      {/* Product Detail */}
      <section className="py-8 md:py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Images & Video */}
            <div>
              <ImageCarousel
                images={product.images || []}
                alt={product.name}
                className="w-full"
              />

              {/* Video */}
              {product.videoUrl && (
                <div className="mt-6">
                  <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <MessageCircle className="h-4 w-4 text-sky-500" />
                    Product Video
                  </h3>
                  <div className="aspect-video rounded-xl overflow-hidden bg-gray-100">
                    {product.videoUrl.includes('youtube.com') || product.videoUrl.includes('youtu.be') ? (
                      <iframe
                        src={product.videoUrl.replace('watch?v=', 'embed/').replace('youtu.be/', 'youtube.com/embed/')}
                        title={`${product.name} video`}
                        className="w-full h-full"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    ) : (
                      <video src={product.videoUrl} controls className="w-full h-full object-contain" />
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Product Info */}
            <div>
              <div className="mb-4">
                <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-sky-100 text-sky-700 mb-3">
                  {categoryLabels[product.category] || product.category}
                </span>
                <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">{product.name}</h1>
                <div className="flex flex-wrap gap-2 mb-4">
                  {product.technology && (
                    <span className="text-xs bg-teal-50 text-teal-700 px-2 py-1 rounded-md">{product.technology}</span>
                  )}
                  {product.capacity && (
                    <span className="text-xs bg-sky-50 text-sky-700 px-2 py-1 rounded-md">{product.capacity} Capacity</span>
                  )}
                  {product.tdsRange && (
                    <span className="text-xs bg-amber-50 text-amber-700 px-2 py-1 rounded-md">TDS: {product.tdsRange}</span>
                  )}
                </div>
              </div>

              {/* Price */}
              <div className="bg-gradient-to-r from-sky-50 to-teal-50 rounded-xl p-4 mb-6">
                <div className="flex items-baseline gap-3">
                  <span className="text-3xl font-bold text-gray-900">₹{parseInt(product.price).toLocaleString('en-IN')}</span>
                  {product.originalPrice && parseInt(product.originalPrice) > parseInt(product.price) && (
                    <>
                      <span className="text-lg text-gray-400 line-through">₹{parseInt(product.originalPrice).toLocaleString('en-IN')}</span>
                      <span className="bg-red-500 text-white text-sm px-2 py-0.5 rounded font-medium">{discount}% OFF</span>
                    </>
                  )}
                </div>
                <p className="text-xs text-gray-500 mt-1">Inclusive of all taxes. Free installation included.</p>
              </div>

              {/* Features */}
              {product.features && product.features.length > 0 && (
                <div className="mb-6">
                  <h3 className="font-semibold text-gray-900 mb-3">Key Features</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {product.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 text-green-500 flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-gray-600">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Specifications */}
              {product.specs && Object.keys(product.specs).length > 0 && (
                <div className="mb-6">
                  <h3 className="font-semibold text-gray-900 mb-3">Specifications</h3>
                  <div className="bg-gray-50 rounded-xl overflow-hidden">
                    {Object.entries(product.specs).map(([key, value], idx) => (
                      <div key={key} className={`flex justify-between py-2.5 px-4 text-sm ${idx % 2 === 0 ? 'bg-gray-50' : 'bg-white'}`}>
                        <span className="text-gray-500 font-medium">{key}</span>
                        <span className="text-gray-900">{value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Trust Badges */}
              <div className="grid grid-cols-3 gap-3 mb-6">
                {[
                  { icon: Shield, text: product.warranty || '1 Year Warranty', color: 'text-green-500' },
                  { icon: Wrench, text: 'Free Installation', color: 'text-sky-500' },
                  { icon: Truck, text: 'Same Day Delivery', color: 'text-amber-500' },
                ].map((badge) => (
                  <div key={badge.text} className="text-center bg-gray-50 rounded-lg p-3">
                    <badge.icon className={`h-5 w-5 ${badge.color} mx-auto mb-1`} />
                    <p className="text-xs text-gray-600 font-medium">{badge.text}</p>
                  </div>
                ))}
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-3">
                <a href={`tel:${settings.phone || '07411591979'}`} className="flex-1">
                  <Button size="lg" className="w-full bg-gradient-to-r from-sky-600 to-teal-600 hover:from-sky-700 hover:to-teal-700 text-white font-semibold shadow-md">
                    <Phone className="mr-2 h-4 w-4" />
                    Call to Order
                  </Button>
                </a>
                <a href={`https://wa.me/${whatsapp}?text=${whatsappMsg}`} target="_blank" rel="noopener noreferrer" className="flex-1">
                  <Button size="lg" className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold shadow-md">
                    💬 WhatsApp Order
                  </Button>
                </a>
              </div>

              <p className="text-xs text-gray-400 mt-3 text-center">
                {settings.hours || 'Mon-Sun 9AM-8PM'} | 24/7 Support Available
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="py-12 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Related <span className="text-sky-600">Products</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
