'use client';

import { useState, useEffect } from 'react';
import {
  Loader2, Eye, EyeOff, LogOut, Package, Store, MessageSquare, Settings,
  Plus, Pencil, Trash2, Upload, X, Save, ChevronLeft, ChevronRight,
  ToggleLeft, ToggleRight, Image as ImageIcon, Check,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';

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
  order: number;
  active: boolean;
}

interface StoreData {
  id: string;
  name: string;
  phone: string;
  address: string;
  googleMapUrl: string;
  googleReviewUrl: string;
  hours: string;
  isVerified: boolean;
  order: number;
  active: boolean;
}

interface TestimonialData {
  id: string;
  name: string;
  location: string;
  rating: number;
  review: string;
  image: string;
  order: number;
  active: boolean;
}

type Tab = 'products' | 'stores' | 'testimonials' | 'settings';

export default function AdminPanel() {
  const [token, setToken] = useState('');
  const [loggedIn, setLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [loggingIn, setLoggingIn] = useState(false);
  const [tab, setTab] = useState<Tab>('products');

  // Data states
  const [products, setProducts] = useState<Product[]>([]);
  const [stores, setStores] = useState<StoreData[]>([]);
  const [testimonials, setTestimonials] = useState<TestimonialData[]>([]);
  const [siteSettings, setSiteSettings] = useState<Record<string, string>>({});

  // Edit states
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [editingStore, setEditingStore] = useState<StoreData | null>(null);
  const [editingTestimonial, setEditingTestimonial] = useState<TestimonialData | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  const headers = () => ({
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`,
  });

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    setLoggingIn(true);
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (res.ok) {
        setToken(data.token);
        setLoggedIn(true);
        localStorage.setItem('admin_token', data.token);
      } else {
        setLoginError(data.error || 'Login failed');
      }
    } catch {
      setLoginError('Network error');
    }
    setLoggingIn(false);
  };

  const handleLogout = () => {
    setToken('');
    setLoggedIn(false);
    localStorage.removeItem('admin_token');
  };

  const loadData = async () => {
    try {
      const [pRes, sRes, tRes, setRes] = await Promise.all([
        fetch('/api/admin/products', { headers: headers() }),
        fetch('/api/stores'),
        fetch('/api/admin/testimonials', { headers: headers() }),
        fetch('/api/settings'),
      ]);
      if (pRes.ok) setProducts(await pRes.json());
      if (sRes.ok) setStores(await sRes.json());
      if (tRes.ok) setTestimonials(await tRes.json());
      if (setRes.ok) setSiteSettings(await setRes.json());
    } catch {}
  };

  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('admin_token');
    if (saved) {
      setToken(saved); // eslint-disable-line react-hooks/set-state-in-effect
      setLoggedIn(true);
    }
    setInitialized(true);
  }, []);

  useEffect(() => {
    if (loggedIn && initialized) loadData(); // eslint-disable-line react-hooks/set-state-in-effect
  }, [loggedIn, initialized]);

  // Product CRUD
  const saveProduct = async () => {
    if (!editingProduct) return;
    setSaving(true);
    try {
      const body = { ...editingProduct };
      if (isNew) {
        await fetch('/api/admin/products', { method: 'POST', headers: headers(), body: JSON.stringify(body) });
      } else {
        await fetch(`/api/admin/products/${editingProduct.id}`, { method: 'PUT', headers: headers(), body: JSON.stringify(body) });
      }
      setEditingProduct(null);
      setIsNew(false);
      loadData();
    } catch {}
    setSaving(false);
  };

  const deleteProduct = async (id: string) => {
    if (!confirm('Delete this product?')) return;
    await fetch(`/api/admin/products/${id}`, { method: 'DELETE', headers: headers() });
    loadData();
  };

  const toggleProduct = async (p: Product) => {
    await fetch(`/api/admin/products/${p.id}`, {
      method: 'PUT',
      headers: headers(),
      body: JSON.stringify({ active: !p.active }),
    });
    loadData();
  };

  // Store update
  const saveStore = async () => {
    if (!editingStore) return;
    setSaving(true);
    try {
      await fetch(`/api/admin/stores/${editingStore.id}`, {
        method: 'PUT',
        headers: headers(),
        body: JSON.stringify(editingStore),
      });
      setEditingStore(null);
      loadData();
    } catch {}
    setSaving(false);
  };

  // Testimonial CRUD
  const saveTestimonial = async () => {
    if (!editingTestimonial) return;
    setSaving(true);
    try {
      if (isNew) {
        await fetch('/api/admin/testimonials', { method: 'POST', headers: headers(), body: JSON.stringify(editingTestimonial) });
      } else {
        await fetch(`/api/admin/testimonials/${editingTestimonial.id}`, {
          method: 'PUT',
          headers: headers(),
          body: JSON.stringify(editingTestimonial),
        });
      }
      setEditingTestimonial(null);
      setIsNew(false);
      loadData();
    } catch {}
    setSaving(false);
  };

  const deleteTestimonial = async (id: string) => {
    if (!confirm('Delete this testimonial?')) return;
    await fetch(`/api/admin/testimonials/${id}`, { method: 'DELETE', headers: headers() });
    loadData();
  };

  // Settings save
  const saveSettings = async () => {
    setSaving(true);
    try {
      await fetch('/api/admin/settings', { method: 'PUT', headers: headers(), body: JSON.stringify(siteSettings) });
      loadData();
    } catch {}
    setSaving(false);
  };

  // Image upload
  const uploadImage = async (file: File): Promise<string> => {
    const formData = new FormData();
    formData.append('file', file);
    const res = await fetch('/api/admin/upload', { method: 'POST', headers: { Authorization: `Bearer ${token}` }, body: formData });
    const data = await res.json();
    return data.url;
  };

  const handleImageUpload = async (files: FileList, type: 'product' | 'testimonial') => {
    setUploading(true);
    try {
      const urls = [];
      for (let i = 0; i < files.length; i++) {
        const url = await uploadImage(files[i]);
        urls.push(url);
      }
      if (type === 'product' && editingProduct) {
        setEditingProduct({ ...editingProduct, images: [...editingProduct.images, ...urls] });
      } else if (type === 'testimonial' && editingTestimonial) {
        setEditingTestimonial({ ...editingTestimonial, image: urls[0] || '' });
      }
    } catch {}
    setUploading(false);
  };

  // Login Screen
  if (!loggedIn) {
    return (
      <div className="min-h-screen pt-28 pb-12 flex items-center justify-center bg-gray-50">
        <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-md mx-4 border border-gray-100">
          <div className="text-center mb-6">
            <div className="bg-gradient-to-br from-sky-500 to-teal-500 w-14 h-14 rounded-xl flex items-center justify-center mx-auto mb-3">
              <Package className="h-7 w-7 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Admin Login</h2>
            <p className="text-gray-500 text-sm mt-1">Royal Water Solutions Dashboard</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Username</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 text-sm"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 text-sm pr-10"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>
            {loginError && (
              <p className="text-red-500 text-sm flex items-center gap-1">
                <X className="h-3 w-3" /> {loginError}
              </p>
            )}
            <Button type="submit" disabled={loggingIn} className="w-full bg-gradient-to-r from-sky-600 to-teal-600 hover:from-sky-700 hover:to-teal-700 text-white font-semibold py-3">
              {loggingIn ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Logging in...</> : 'Login'}
            </Button>
          </form>
        </div>
      </div>
    );
  }

  // Dashboard
  const tabs: { id: Tab; label: string; icon: typeof Package }[] = [
    { id: 'products', label: 'Products', icon: Package },
    { id: 'stores', label: 'Stores', icon: Store },
    { id: 'testimonials', label: 'Testimonials', icon: MessageSquare },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen pt-28 pb-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
            <p className="text-gray-500 text-sm">Manage your website content</p>
          </div>
          <Button variant="outline" onClick={handleLogout} size="sm" className="text-red-600 hover:bg-red-50">
            <LogOut className="mr-2 h-4 w-4" /> Logout
          </Button>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 bg-white rounded-xl p-1 shadow-sm border border-gray-100 mb-6 overflow-x-auto">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${
                tab === t.id ? 'bg-sky-600 text-white shadow-sm' : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <t.icon className="h-4 w-4" />
              {t.label}
            </button>
          ))}
        </div>

        {/* Products Tab */}
        {tab === 'products' && !editingProduct && (
          <div>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold text-gray-900">{products.length} Products</h2>
              <Button
                onClick={() => {
                  setEditingProduct({
                    id: '', name: '', slug: '', description: '', price: '', originalPrice: '',
                    category: 'ro-systems', images: [], videoUrl: '', features: [],
                    specs: {}, technology: '', capacity: '', warranty: '1 Year', tdsRange: '',
                    order: products.length + 1, active: true,
                  });
                  setIsNew(true);
                }}
                size="sm"
                className="bg-sky-600 hover:bg-sky-700 text-white"
              >
                <Plus className="mr-1 h-4 w-4" /> Add Product
              </Button>
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50 border-b border-gray-100">
                    <tr>
                      <th className="text-left px-4 py-3 font-medium text-gray-500">Product</th>
                      <th className="text-left px-4 py-3 font-medium text-gray-500">Category</th>
                      <th className="text-left px-4 py-3 font-medium text-gray-500">Price</th>
                      <th className="text-left px-4 py-3 font-medium text-gray-500">Status</th>
                      <th className="text-left px-4 py-3 font-medium text-gray-500">Order</th>
                      <th className="text-right px-4 py-3 font-medium text-gray-500">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((p) => (
                      <tr key={p.id} className="border-b border-gray-50 hover:bg-gray-50/50">
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-sky-50 rounded-lg flex items-center justify-center overflow-hidden flex-shrink-0">
                              {p.images && p.images[0] ? (
                                <img src={p.images[0]} alt={p.name} className="w-full h-full object-contain" />
                              ) : (
                                <ImageIcon className="h-4 w-4 text-sky-300" />
                              )}
                            </div>
                            <div className="min-w-0">
                              <p className="font-medium text-gray-900 truncate">{p.name}</p>
                              <p className="text-xs text-gray-400">{p.technology}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-gray-600 capitalize">{p.category.replace('-', ' ')}</td>
                        <td className="px-4 py-3 font-medium text-gray-900">₹{parseInt(p.price).toLocaleString('en-IN')}</td>
                        <td className="px-4 py-3">
                          <button onClick={() => toggleProduct(p)} className="flex items-center gap-1">
                            {p.active ? (
                              <ToggleRight className="h-5 w-5 text-green-500" />
                            ) : (
                              <ToggleLeft className="h-5 w-5 text-gray-300" />
                            )}
                            <span className={`text-xs ${p.active ? 'text-green-600' : 'text-gray-400'}`}>
                              {p.active ? 'Active' : 'Hidden'}
                            </span>
                          </button>
                        </td>
                        <td className="px-4 py-3 text-gray-600">{p.order}</td>
                        <td className="px-4 py-3">
                          <div className="flex justify-end gap-2">
                            <button onClick={() => { setEditingProduct(p); setIsNew(false); }} className="p-1.5 hover:bg-sky-50 rounded-lg text-sky-600 transition-colors">
                              <Pencil className="h-4 w-4" />
                            </button>
                            <button onClick={() => deleteProduct(p.id)} className="p-1.5 hover:bg-red-50 rounded-lg text-red-500 transition-colors">
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Product Edit Form */}
        {tab === 'products' && editingProduct && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-semibold text-gray-900">{isNew ? 'Add New Product' : 'Edit Product'}</h2>
              <Button variant="ghost" size="sm" onClick={() => { setEditingProduct(null); setIsNew(false); }}>
                <X className="mr-1 h-4 w-4" /> Cancel
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Name *</label>
                <input value={editingProduct.name} onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })} className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 text-sm" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Slug *</label>
                <input value={editingProduct.slug} onChange={(e) => setEditingProduct({ ...editingProduct, slug: e.target.value })} className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 text-sm" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Price *</label>
                <input value={editingProduct.price} onChange={(e) => setEditingProduct({ ...editingProduct, price: e.target.value })} className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 text-sm" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Original Price</label>
                <input value={editingProduct.originalPrice} onChange={(e) => setEditingProduct({ ...editingProduct, originalPrice: e.target.value })} className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 text-sm" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                <select value={editingProduct.category} onChange={(e) => setEditingProduct({ ...editingProduct, category: e.target.value })} className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 text-sm">
                  <option value="ro-systems">RO Systems</option>
                  <option value="uv-systems">UV Systems</option>
                  <option value="uf-systems">UF Systems</option>
                  <option value="accessories">Accessories</option>
                  <option value="amc-plans">AMC Plans</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Technology</label>
                <input value={editingProduct.technology} onChange={(e) => setEditingProduct({ ...editingProduct, technology: e.target.value })} className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 text-sm" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Capacity</label>
                <input value={editingProduct.capacity} onChange={(e) => setEditingProduct({ ...editingProduct, capacity: e.target.value })} className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 text-sm" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Warranty</label>
                <input value={editingProduct.warranty} onChange={(e) => setEditingProduct({ ...editingProduct, warranty: e.target.value })} className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 text-sm" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">TDS Range</label>
                <input value={editingProduct.tdsRange} onChange={(e) => setEditingProduct({ ...editingProduct, tdsRange: e.target.value })} className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 text-sm" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Video URL</label>
                <input value={editingProduct.videoUrl} onChange={(e) => setEditingProduct({ ...editingProduct, videoUrl: e.target.value })} className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 text-sm" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Order</label>
                <input type="number" value={editingProduct.order} onChange={(e) => setEditingProduct({ ...editingProduct, order: parseInt(e.target.value) || 0 })} className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 text-sm" />
              </div>
              <div className="flex items-center gap-2">
                <Switch checked={editingProduct.active} onCheckedChange={(checked) => setEditingProduct({ ...editingProduct, active: checked })} />
                <label className="text-sm font-medium text-gray-700">Active</label>
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea value={editingProduct.description} onChange={(e) => setEditingProduct({ ...editingProduct, description: e.target.value })} rows={3} className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 text-sm" />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Features (one per line)</label>
                <textarea
                  value={(editingProduct.features || []).join('\n')}
                  onChange={(e) => setEditingProduct({ ...editingProduct, features: e.target.value.split('\n').filter(Boolean) })}
                  rows={5}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 text-sm"
                />
              </div>

              {/* Images */}
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">Product Images</label>
                <div className="flex flex-wrap gap-3 mb-3">
                  {editingProduct.images.map((img, idx) => (
                    <div key={idx} className="relative group">
                      <div className="w-20 h-20 bg-gray-50 rounded-lg overflow-hidden border border-gray-200">
                        <img src={img} alt={`Product ${idx + 1}`} className="w-full h-full object-contain" />
                      </div>
                      <button
                        onClick={() => setEditingProduct({ ...editingProduct, images: editingProduct.images.filter((_, i) => i !== idx) })}
                        className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </div>
                  ))}
                </div>
                <div className="flex items-center gap-3">
                  <label className="flex items-center gap-2 bg-sky-50 text-sky-600 px-4 py-2 rounded-lg text-sm cursor-pointer hover:bg-sky-100 transition-colors">
                    <Upload className="h-4 w-4" />
                    {uploading ? 'Uploading...' : 'Upload Images'}
                    <input type="file" multiple accept="image/*" className="hidden" onChange={(e) => e.target.files && handleImageUpload(e.target.files, 'product')} />
                  </label>
                  <span className="text-xs text-gray-400">Or add URL:</span>
                  <div className="flex gap-2 flex-1">
                    <input
                      type="text"
                      placeholder="Image URL"
                      className="flex-1 px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          const val = (e.target as HTMLInputElement).value.trim();
                          if (val) {
                            setEditingProduct({ ...editingProduct, images: [...editingProduct.images, val] });
                            (e.target as HTMLInputElement).value = '';
                          }
                        }
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-gray-100">
              <Button variant="outline" onClick={() => { setEditingProduct(null); setIsNew(false); }}>Cancel</Button>
              <Button onClick={saveProduct} disabled={saving} className="bg-sky-600 hover:bg-sky-700 text-white">
                {saving ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Saving...</> : <><Save className="mr-2 h-4 w-4" /> Save Product</>}
              </Button>
            </div>
          </div>
        )}

        {/* Stores Tab */}
        {tab === 'stores' && !editingStore && (
          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Store Locations</h2>
            <div className="space-y-4">
              {stores.map((s) => (
                <div key={s.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold text-gray-900">{s.name}</h3>
                        {s.isVerified && <span className="bg-green-100 text-green-600 text-[10px] px-1.5 py-0.5 rounded-full">Verified</span>}
                      </div>
                      <p className="text-sm text-gray-600">{s.address}</p>
                      <p className="text-sm text-sky-600 mt-1">{s.phone}</p>
                    </div>
                    <Button variant="outline" size="sm" onClick={() => setEditingStore(s)}>
                      <Pencil className="mr-1 h-3 w-3" /> Edit
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'stores' && editingStore && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-semibold text-gray-900">Edit {editingStore.name}</h2>
              <Button variant="ghost" size="sm" onClick={() => setEditingStore(null)}>
                <X className="mr-1 h-4 w-4" /> Cancel
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Store Name</label>
                <input value={editingStore.name} onChange={(e) => setEditingStore({ ...editingStore, name: e.target.value })} className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 text-sm" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                <input value={editingStore.phone} onChange={(e) => setEditingStore({ ...editingStore, phone: e.target.value })} className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 text-sm" />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                <textarea value={editingStore.address} onChange={(e) => setEditingStore({ ...editingStore, address: e.target.value })} rows={2} className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 text-sm" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Google Map URL</label>
                <input value={editingStore.googleMapUrl} onChange={(e) => setEditingStore({ ...editingStore, googleMapUrl: e.target.value })} className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 text-sm" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Google Review URL</label>
                <input value={editingStore.googleReviewUrl} onChange={(e) => setEditingStore({ ...editingStore, googleReviewUrl: e.target.value })} className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 text-sm" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Hours</label>
                <input value={editingStore.hours} onChange={(e) => setEditingStore({ ...editingStore, hours: e.target.value })} className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 text-sm" />
              </div>
              <div className="flex items-center gap-2">
                <Switch checked={editingStore.isVerified} onCheckedChange={(checked) => setEditingStore({ ...editingStore, isVerified: checked })} />
                <label className="text-sm font-medium text-gray-700">Verified</label>
              </div>
            </div>
            <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-gray-100">
              <Button variant="outline" onClick={() => setEditingStore(null)}>Cancel</Button>
              <Button onClick={saveStore} disabled={saving} className="bg-sky-600 hover:bg-sky-700 text-white">
                {saving ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Saving...</> : <><Save className="mr-2 h-4 w-4" /> Save Store</>}
              </Button>
            </div>
          </div>
        )}

        {/* Testimonials Tab */}
        {tab === 'testimonials' && !editingTestimonial && (
          <div>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold text-gray-900">{testimonials.length} Testimonials</h2>
              <Button
                onClick={() => {
                  setEditingTestimonial({ id: '', name: '', location: '', rating: 5, review: '', image: '', order: testimonials.length + 1, active: true });
                  setIsNew(true);
                }}
                size="sm"
                className="bg-sky-600 hover:bg-sky-700 text-white"
              >
                <Plus className="mr-1 h-4 w-4" /> Add Testimonial
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {testimonials.map((t) => (
                <div key={t.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <p className="font-medium text-gray-900">{t.name}</p>
                      <p className="text-xs text-gray-500">{t.location}</p>
                    </div>
                    <div className="flex gap-1">
                      <button onClick={() => { setEditingTestimonial(t); setIsNew(false); }} className="p-1 hover:bg-sky-50 rounded text-sky-600"><Pencil className="h-3.5 w-3.5" /></button>
                      <button onClick={() => deleteTestimonial(t.id)} className="p-1 hover:bg-red-50 rounded text-red-500"><Trash2 className="h-3.5 w-3.5" /></button>
                    </div>
                  </div>
                  <div className="flex gap-0.5 mb-2">
                    {[...Array(t.rating)].map((_, i) => <span key={i} className="text-amber-400 text-xs">★</span>)}
                  </div>
                  <p className="text-sm text-gray-600 line-clamp-3">{t.review}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'testimonials' && editingTestimonial && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-semibold text-gray-900">{isNew ? 'Add Testimonial' : 'Edit Testimonial'}</h2>
              <Button variant="ghost" size="sm" onClick={() => { setEditingTestimonial(null); setIsNew(false); }}>
                <X className="mr-1 h-4 w-4" /> Cancel
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Name *</label>
                <input value={editingTestimonial.name} onChange={(e) => setEditingTestimonial({ ...editingTestimonial, name: e.target.value })} className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 text-sm" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                <input value={editingTestimonial.location} onChange={(e) => setEditingTestimonial({ ...editingTestimonial, location: e.target.value })} className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 text-sm" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Rating (1-5)</label>
                <input type="number" min={1} max={5} value={editingTestimonial.rating} onChange={(e) => setEditingTestimonial({ ...editingTestimonial, rating: parseInt(e.target.value) || 5 })} className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 text-sm" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Order</label>
                <input type="number" value={editingTestimonial.order} onChange={(e) => setEditingTestimonial({ ...editingTestimonial, order: parseInt(e.target.value) || 0 })} className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 text-sm" />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Review *</label>
                <textarea value={editingTestimonial.review} onChange={(e) => setEditingTestimonial({ ...editingTestimonial, review: e.target.value })} rows={4} className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 text-sm" />
              </div>
              <div className="flex items-center gap-2">
                <Switch checked={editingTestimonial.active} onCheckedChange={(checked) => setEditingTestimonial({ ...editingTestimonial, active: checked })} />
                <label className="text-sm font-medium text-gray-700">Active</label>
              </div>
            </div>
            <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-gray-100">
              <Button variant="outline" onClick={() => { setEditingTestimonial(null); setIsNew(false); }}>Cancel</Button>
              <Button onClick={saveTestimonial} disabled={saving} className="bg-sky-600 hover:bg-sky-700 text-white">
                {saving ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Saving...</> : <><Save className="mr-2 h-4 w-4" /> Save Testimonial</>}
              </Button>
            </div>
          </div>
        )}

        {/* Settings Tab */}
        {tab === 'settings' && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">Site Settings</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {Object.entries(siteSettings).map(([key, value]) => (
                <div key={key}>
                  <label className="block text-sm font-medium text-gray-700 mb-1 capitalize">{key.replace(/([A-Z])/g, ' $1')}</label>
                  <input
                    value={value}
                    onChange={(e) => setSiteSettings({ ...siteSettings, [key]: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 text-sm"
                  />
                </div>
              ))}
            </div>
            <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-gray-100">
              <Button onClick={saveSettings} disabled={saving} className="bg-sky-600 hover:bg-sky-700 text-white">
                {saving ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Saving...</> : <><Save className="mr-2 h-4 w-4" /> Save Settings</>}
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
