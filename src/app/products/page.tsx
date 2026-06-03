'use client';

import { useEffect, useState, useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import { Search, SlidersHorizontal, Droplets, X } from 'lucide-react';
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

const categories = [
  { value: 'all', label: 'All Products' },
  { value: 'ro-systems', label: 'RO Systems' },
  { value: 'uv-systems', label: 'UV Systems' },
  { value: 'uf-systems', label: 'UF Systems' },
  { value: 'accessories', label: 'Accessories' },
  { value: 'amc-plans', label: 'AMC Plans' },
];

const priceRanges = [
  { value: 'all', label: 'All Prices' },
  { value: 'under-8000', label: 'Under ₹8,000' },
  { value: '8000-12000', label: '₹8,000 - ₹12,000' },
  { value: '12000-15000', label: '₹12,000 - ₹15,000' },
  { value: 'above-15000', label: 'Above ₹15,000' },
];

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [priceRange, setPriceRange] = useState('all');
  const [search, setSearch] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const searchParams = useSearchParams();

  const categoryParam = searchParams.get('category');
  const [category, setCategory] = useState(categoryParam || 'all');

  useEffect(() => {
    if (categoryParam) setCategory(categoryParam); // eslint-disable-line react-hooks/set-state-in-effect
  }, [categoryParam]);

  useEffect(() => {
    fetch('/api/products')
      .then((r) => r.json())
      .then(setProducts)
      .catch(() => {});
  }, []);

  const filtered = useMemo(() => {
    let result = [...products];

    // Category filter
    if (category !== 'all') {
      result = result.filter((p) => p.category === category);
    }

    // Price filter
    if (priceRange !== 'all') {
      result = result.filter((p) => {
        const price = parseInt(p.price);
        switch (priceRange) {
          case 'under-8000': return price < 8000;
          case '8000-12000': return price >= 8000 && price <= 12000;
          case '12000-15000': return price > 12000 && price <= 15000;
          case 'above-15000': return price > 15000;
          default: return true;
        }
      });
    }

    // Search filter
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.technology.toLowerCase().includes(q)
      );
    }

    return result;
  }, [products, category, priceRange, search]);

  const clearFilters = () => {
    setCategory('all');
    setPriceRange('all');
    setSearch('');
  };

  const hasActiveFilters = category !== 'all' || priceRange !== 'all' || search !== '';

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="pt-32 pb-12 bg-gradient-to-br from-sky-600 via-sky-700 to-teal-700 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-3">
            Our <span className="text-cyan-300">Products</span>
          </h1>
          <p className="text-sky-100 text-lg max-w-2xl">
            Explore our range of RO, UV, and UF water purifiers. Find the perfect purifier for your family&apos;s needs.
          </p>
        </div>
      </section>

      <section className="py-8 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4">
          {/* Search & Filter Bar */}
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
            <div className="relative flex-1 w-full sm:max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search water purifiers..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent text-sm"
              />
              {search && (
                <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2">
                  <X className="h-4 w-4 text-gray-400 hover:text-gray-600" />
                </button>
              )}
            </div>
            <div className="flex gap-2 items-center">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowFilters(!showFilters)}
                className="lg:hidden"
              >
                <SlidersHorizontal className="h-4 w-4 mr-1" />
                Filters
              </Button>
              {hasActiveFilters && (
                <Button variant="ghost" size="sm" onClick={clearFilters} className="text-gray-500">
                  Clear All
                </Button>
              )}
            </div>
          </div>

          {/* Category Tabs - Desktop */}
          <div className="hidden lg:flex gap-2 mt-4 flex-wrap">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setCategory(cat.value)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  category === cat.value
                    ? 'bg-sky-600 text-white shadow-md'
                    : 'bg-gray-100 text-gray-600 hover:bg-sky-50 hover:text-sky-600'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Mobile Filters */}
          {showFilters && (
            <div className="lg:hidden mt-4 p-4 bg-gray-50 rounded-lg space-y-4 animate-in slide-in-from-top-2 duration-200">
              <div>
                <label className="text-sm font-medium text-gray-700 mb-2 block">Category</label>
                <div className="flex flex-wrap gap-2">
                  {categories.map((cat) => (
                    <button
                      key={cat.value}
                      onClick={() => setCategory(cat.value)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                        category === cat.value
                          ? 'bg-sky-600 text-white'
                          : 'bg-white text-gray-600 border border-gray-200'
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 mb-2 block">Price Range</label>
                <div className="flex flex-wrap gap-2">
                  {priceRanges.map((pr) => (
                    <button
                      key={pr.value}
                      onClick={() => setPriceRange(pr.value)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                        priceRange === pr.value
                          ? 'bg-sky-600 text-white'
                          : 'bg-white text-gray-600 border border-gray-200'
                      }`}
                    >
                      {pr.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Price Range - Desktop */}
          <div className="hidden lg:flex gap-2 mt-3">
            {priceRanges.map((pr) => (
              <button
                key={pr.value}
                onClick={() => setPriceRange(pr.value)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  priceRange === pr.value
                    ? 'bg-teal-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-teal-50 hover:text-teal-600'
                }`}
              >
                {pr.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-8 md:py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          {filtered.length > 0 ? (
            <>
              <p className="text-sm text-gray-500 mb-6">
                Showing {filtered.length} product{filtered.length !== 1 ? 's' : ''}
                {category !== 'all' && ` in ${categories.find((c) => c.value === category)?.label}`}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filtered.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </>
          ) : (
            <div className="text-center py-20">
              <Droplets className="h-16 w-16 text-sky-200 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No products found</h3>
              <p className="text-gray-500 mb-4">Try adjusting your filters or search term</p>
              <Button variant="outline" onClick={clearFilters}>
                Clear All Filters
              </Button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
