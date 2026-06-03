'use client';

import Link from 'next/link';
import { Droplets, Shield, Wrench } from 'lucide-react';
import ImageCarousel from './ImageCarousel';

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

const categoryLabels: Record<string, string> = {
  'ro-systems': 'RO System',
  'uv-systems': 'UV System',
  'uf-systems': 'UF System',
  'accessories': 'Accessories',
  'amc-plans': 'AMC Plan',
};

const categoryColors: Record<string, string> = {
  'ro-systems': 'bg-sky-100 text-sky-700',
  'uv-systems': 'bg-purple-100 text-purple-700',
  'uf-systems': 'bg-teal-100 text-teal-700',
  'accessories': 'bg-amber-100 text-amber-700',
  'amc-plans': 'bg-green-100 text-green-700',
};

function Badge({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${className}`}>
      {children}
    </span>
  );
}

export default function ProductCard({ product }: { product: Product }) {
  const discount = product.originalPrice
    ? Math.round(((parseInt(product.originalPrice) - parseInt(product.price)) / parseInt(product.originalPrice)) * 100)
    : 0;

  return (
    <Link href={`/products/${product.id}`} className="group block">
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden h-full flex flex-col">
        {/* Image Section */}
        <div className="relative">
          <div className="aspect-square overflow-hidden">
            {product.images && product.images.length > 0 ? (
              <img
                src={product.images[0]}
                alt={product.name}
                className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-500"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                  target.parentElement!.innerHTML = `
                    <div class="flex items-center justify-center h-full bg-gradient-to-br from-sky-50 to-teal-50">
                      <div class="text-center p-6">
                        <svg class="h-12 w-12 text-sky-300 mx-auto mb-2" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                          <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/>
                        </svg>
                        <p class="text-sky-400 text-sm font-medium">${product.name}</p>
                      </div>
                    </div>
                  `;
                }}
              />
            ) : (
              <div className="flex items-center justify-center h-full bg-gradient-to-br from-sky-50 to-teal-50">
                <div className="text-center p-6">
                  <Droplets className="h-12 w-12 text-sky-300 mx-auto mb-2" />
                  <p className="text-sky-400 text-sm font-medium">{product.name}</p>
                </div>
              </div>
            )}
          </div>

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            <Badge className={categoryColors[product.category] || 'bg-gray-100 text-gray-700'}>
              {categoryLabels[product.category] || product.category}
            </Badge>
            {discount > 0 && (
              <Badge className="bg-red-500 text-white">
                {discount}% OFF
              </Badge>
            )}
          </div>
        </div>

        {/* Content Section */}
        <div className="p-4 flex-1 flex flex-col">
          <h3 className="font-semibold text-gray-900 group-hover:text-sky-600 transition-colors line-clamp-2 mb-1">
            {product.name}
          </h3>

          {/* Tech badges */}
          <div className="flex flex-wrap gap-1 mb-2">
            {product.technology && (
              <span className="text-[10px] bg-sky-50 text-sky-600 px-1.5 py-0.5 rounded">
                {product.technology}
              </span>
            )}
            {product.capacity && (
              <span className="text-[10px] bg-teal-50 text-teal-600 px-1.5 py-0.5 rounded">
                {product.capacity}
              </span>
            )}
          </div>

          <p className="text-xs text-gray-500 line-clamp-2 mb-3 flex-1">{product.description}</p>

          {/* Price */}
          <div className="flex items-baseline gap-2 mb-3">
            <span className="text-xl font-bold text-gray-900">₹{parseInt(product.price).toLocaleString('en-IN')}</span>
            {product.originalPrice && parseInt(product.originalPrice) > parseInt(product.price) && (
              <span className="text-sm text-gray-400 line-through">₹{parseInt(product.originalPrice).toLocaleString('en-IN')}</span>
            )}
          </div>

          {/* Quick features */}
          <div className="flex items-center gap-3 text-xs text-gray-500 mb-3">
            <span className="flex items-center gap-1">
              <Shield className="h-3 w-3 text-green-500" />
              {product.warranty}
            </span>
            <span className="flex items-center gap-1">
              <Wrench className="h-3 w-3 text-sky-500" />
              Free Install
            </span>
          </div>

          {/* CTA */}
          <div className="bg-gradient-to-r from-sky-600 to-teal-600 text-white text-center py-2 rounded-lg text-sm font-medium group-hover:shadow-md transition-shadow">
            View Details →
          </div>
        </div>
      </div>
    </Link>
  );
}
