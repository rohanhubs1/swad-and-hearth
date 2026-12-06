import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Edit3,
  IndianRupee,
  LayoutDashboard,
  LogOut,
  MessageSquare,
  Package,
  Plus,
  RotateCcw,
  Settings,
  ShoppingCart,
  Tag,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CATEGORIES } from '../data/products';
import { ORDER_STATUSES } from '../data/seedData';

const PRODUCT_IMAGES = [
  '/images/thekua/atta-thekua.jpg',
  '/images/thekua/suji-coconut-thekua.jpg',
  '/images/thekua/gujiya.jpg',
  '/images/thekua/classic-premium-combo.jpg',
  '/images/thekua/thekua-gujiya-combo.jpg',
  '/images/thekua/family-box.jpg',
  '/images/thekua/mini-trial-box.jpg',
];

const EMPTY_PRODUCT_FORM = {
  name: '',
  subtitle: '',
  category: 'Thekua',
  badge: 'Fresh Batch',
  shelfLife: '21 Days',
  image: PRODUCT_IMAGES[0],
  description: '',
  ingredientsText: 'Stone-milled Sharbati Wheat, Organic Jaggery, Pure A2 Cow Ghee',
  inStock: true,
  variants: [
    { weight: '250g', price: 299, compareAt: 349, pieces: '8–10 pieces' },
    { weight: '500g', price: 549, compareAt: 629, pieces: '18–20 pieces' },
    { weight: '1kg', price: 999, compareAt: 1149, pieces: '36–40 pieces' },
  ],
};

export default function AdminPage() {
  const {
    currentUser,
    logout,
    products,
    orders,
    promoCodes,
    users,
    inquiries,
    settings,
    addProduct,
    updateProduct,
    deleteProduct,
    toggleProductStock,
    updateOrderStatus,
    createPromoCode,
    togglePromoActive,
    updateInquiryStatus,
    updateSettings,
    resetDemoData,
  } = useStore();

  const [activeView, setActiveView] = useState('overview');
  const [orderStatusFilter, setOrderStatusFilter] = useState('All');

  // Product modal state
  const [editingId, setEditingId] = useState(null);
  const [showProductForm, setShowProductForm] = useState(false);
  const [productForm, setProductForm] = useState(EMPTY_PRODUCT_FORM);

  // Promo form state
  const [promoForm, setPromoForm] = useState({
    code: '',
    discountPercent: 15,
    description: '',
  });
  const [promoError, setPromoError] = useState('');

  // Settings saved feedback
  const [settingsSaved, setSettingsSaved] = useState(false);

  const metrics = useMemo(() => {
    const totalRevenue = orders
      .filter((o) => o.status !== 'Cancelled')
      .reduce((sum, o) => sum + (o.totals?.total || 0), 0);
    const outOfStockCount = products.filter((p) => p.inStock === false).length;
    const newInquiriesCount = inquiries.filter((i) => i.status === 'New').length;
    return {
      totalRevenue,
      totalOrders: orders.length,
      totalProducts: products.length,
      outOfStockCount,
      newInquiriesCount,
    };
  }, [orders, products, inquiries]);

  const filteredOrders = useMemo(() => {
    if (orderStatusFilter === 'All') return orders;
    return orders.filter((o) => o.status === orderStatusFilter);
  }, [orders, orderStatusFilter]);

  const customerSummaries = useMemo(() => {
    return users.map((u) => {
      const userOrders = orders.filter(
        (o) => o.userEmail?.toLowerCase() === u.email.toLowerCase()
      );
      const totalSpent = userOrders
        .filter((o) => o.status !== 'Cancelled')
        .reduce((sum, o) => sum + (o.totals?.total || 0), 0);
      return {
        ...u,
        ordersCount: userOrders.length,
        totalSpent,
      };
    });
  }, [users, orders]);

  const openAddProduct = () => {
    setEditingId(null);
    setProductForm(EMPTY_PRODUCT_FORM);
    setShowProductForm(true);
  };

  const openEditProduct = (product) => {
    setEditingId(product.id);
    setProductForm({
      name: product.name,
      subtitle: product.subtitle,
      category: product.category,
      badge: product.badge || '',
      shelfLife: product.shelfLife || '21 Days',
      image: product.image,
      description: product.description || '',
      ingredientsText: (product.ingredients || []).join(', '),
      inStock: product.inStock !== false,
      variants: product.variants.map((v) => ({ ...v })),
    });
    setShowProductForm(true);
  };

  const handleVariantChange = (idx, field, value) => {
    setProductForm((prev) => ({
      ...prev,
      variants: prev.variants.map((v, i) =>
        i === idx
          ? {
              ...v,
              [field]:
                field === 'price' || field === 'compareAt'
                  ? Number(value) || 0
                  : value,
            }
          : v
      ),
    }));
  };

  const handleSaveProduct = (e) => {
    e.preventDefault();
    const payload = {
      name: productForm.name.trim(),
      subtitle: productForm.subtitle.trim(),
      category: productForm.category,
      badge: productForm.badge.trim(),
      shelfLife: productForm.shelfLife.trim(),
      image: productForm.image,
      description:
        productForm.description.trim() || productForm.subtitle.trim(),
      ingredients: productForm.ingredientsText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      flavorTags: ['traditional', 'tea-time'],
      isCombo: productForm.category === 'Gift Combos',
      inStock: productForm.inStock,
      variants: productForm.variants,
    };

    if (editingId) {
      updateProduct(editingId, payload);
    } else {
      addProduct(payload);
    }
    setShowProductForm(false);
    setEditingId(null);
  };

  const handleCreatePromo = (e) => {
    e.preventDefault();
    setPromoError('');
    const res = createPromoCode(promoForm);
    if (!res.ok) {
      setPromoError(res.message);
      return;
    }
    setPromoForm({ code: '', discountPercent: 15, description: '' });
  };

  const handleSaveSettings = (e) => {
    e.preventDefault();
    setSettingsSaved(true);
    setTimeout(() => setSettingsSaved(false), 2500);
  };

  const navItems = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'products', label: 'Products', icon: Package },
    { id: 'orders', label: 'Orders', icon: ShoppingCart },
    { id: 'promos', label: 'Promo Codes', icon: Tag },
    { id: 'customers', label: 'Customers', icon: Users },
    {
      id: 'inquiries',
      label: 'Inquiries',
      icon: MessageSquare,
      badge: metrics.newInquiriesCount,
    },
    { id: 'settings', label: 'Kitchen Settings', icon: Settings },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-[240px_1fr]">
        {/* Sidebar */}
        <aside className="h-fit rounded-3xl bg-[#3A0E14] p-5 text-[#FBF7F0] shadow-lg">
          <div className="border-b border-[#FBF7F0]/15 pb-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D98A1C]">
              Admin Console
            </p>
            <p className="mt-1 font-display text-2xl font-bold">Swad &amp; Hearth</p>
            <p className="mt-0.5 text-xs text-[#FBF7F0]/70">{currentUser?.name}</p>
          </div>

          <nav className="mt-4 space-y-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveView(item.id)}
                  className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                    active
                      ? 'bg-[#D98A1C] font-semibold text-[#3A0E14]'
                      : 'text-[#FBF7F0]/85 hover:bg-[#FBF7F0]/10'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </span>
                  {item.badge > 0 && (
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                        active
                          ? 'bg-[#3A0E14] text-[#FBF7F0]'
                          : 'bg-[#D98A1C] text-[#3A0E14]'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={logout}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl border border-[#FBF7F0]/20 py-2 text-xs font-semibold text-[#FBF7F0]/85 transition hover:border-[#D98A1C] hover:text-[#D98A1C]"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign Out
          </button>
        </aside>

        {/* Main Content */}
        <div className="min-w-0 space-y-6">
          {/* 1. OVERVIEW */}
          {activeView === 'overview' && (
            <div className="space-y-6">
              <div>
                <h1 className="font-display text-3xl font-bold text-[#3A0E14] sm:text-4xl">
                  Kitchen Overview
                </h1>
                <p className="text-sm text-[#2A1115]/70">
                  Live store metrics and recent kitchen activity.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div className="rounded-2xl border border-[#3A0E14]/10 bg-white p-5 shadow-xs">
                  <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#8B1E2B]">
                    <span>Total Revenue</span>
                    <IndianRupee className="h-4 w-4 text-[#D98A1C]" />
                  </div>
                  <p className="mt-2 font-display text-4xl font-bold text-[#3A0E14]">
                    ₹{metrics.totalRevenue.toLocaleString('en-IN')}
                  </p>
                </div>

                <div className="rounded-2xl border border-[#3A0E14]/10 bg-white p-5 shadow-xs">
                  <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#8B1E2B]">
                    <span>Total Orders</span>
                    <ShoppingCart className="h-4 w-4 text-[#D98A1C]" />
                  </div>
                  <p className="mt-2 font-display text-4xl font-bold text-[#3A0E14]">
                    {metrics.totalOrders}
                  </p>
                </div>

                <div className="rounded-2xl border border-[#3A0E14]/10 bg-white p-5 shadow-xs">
                  <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#8B1E2B]">
                    <span>Products</span>
                    <Package className="h-4 w-4 text-[#D98A1C]" />
                  </div>
                  <p className="mt-2 font-display text-4xl font-bold text-[#3A0E14]">
                    {metrics.totalProducts}
                  </p>
                </div>

                <div className="rounded-2xl border border-[#3A0E14]/10 bg-white p-5 shadow-xs">
                  <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#8B1E2B]">
                    <span>New Inquiries</span>
                    <MessageSquare className="h-4 w-4 text-[#D98A1C]" />
                  </div>
                  <p className="mt-2 font-display text-4xl font-bold text-[#3A0E14]">
                    {metrics.newInquiriesCount}
                  </p>
                </div>
              </div>

              {metrics.outOfStockCount > 0 && (
                <div className="flex items-center justify-between rounded-2xl border border-amber-300 bg-amber-50 px-5 py-3.5 text-sm text-amber-900">
                  <span className="flex items-center gap-2 font-medium">
                    <AlertTriangle className="h-4 w-4 text-amber-700" />
                    {metrics.outOfStockCount} product(s) currently marked Out of Stock.
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveView('products')}
                    className="text-xs font-bold underline"
                  >
                    Review Products
                  </button>
                </div>
              )}

              {/* Recent Orders Table */}
              <div className="overflow-hidden rounded-2xl border border-[#3A0E14]/10 bg-white shadow-xs">
                <div className="flex items-center justify-between border-b border-[#3A0E14]/10 px-6 py-4">
                  <h2 className="font-display text-2xl font-bold text-[#3A0E14]">
                    Recent Orders
                  </h2>
                  <button
                    type="button"
                    onClick={() => setActiveView('orders')}
                    className="text-xs font-semibold text-[#8B1E2B] hover:underline"
                  >
                    Manage all →
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-[#FBF7F0] text-xs uppercase tracking-wider text-[#3A0E14]/70">
                      <tr>
                        <th className="px-6 py-3">Order #</th>
                        <th className="px-6 py-3">Customer</th>
                        <th className="px-6 py-3">Items</th>
                        <th className="px-6 py-3">Total</th>
                        <th className="px-6 py-3">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#3A0E14]/10">
                      {orders.slice(0, 5).map((o) => (
                        <tr key={o.orderNumber}>
                          <td className="px-6 py-3.5 font-semibold text-[#3A0E14]">
                            #{o.orderNumber}
                          </td>
                          <td className="px-6 py-3.5">{o.customer?.fullName}</td>
                          <td className="px-6 py-3.5 text-xs text-[#2A1115]/70">
                            {o.items?.length} item(s)
                          </td>
                          <td className="px-6 py-3.5 font-semibold">
                            ₹{o.totals?.total}
                          </td>
                          <td className="px-6 py-3.5">
                            <span className="rounded-full bg-[#F3EAD8] px-2.5 py-1 text-xs font-semibold text-[#3A0E14]">
                              {o.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* 2. PRODUCTS */}
          {activeView === 'products' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h1 className="font-display text-3xl font-bold text-[#3A0E14] sm:text-4xl">
                    Products Catalog
                  </h1>
                  <p className="text-sm text-[#2A1115]/70">
                    Add, edit, toggle stock, or delete products live on `/shop`.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={openAddProduct}
                  className="inline-flex items-center gap-2 rounded-full bg-[#8B1E2B] px-5 py-2.5 text-xs font-semibold text-[#FBF7F0] shadow-sm hover:bg-[#3A0E14]"
                >
                  <Plus className="h-4 w-4 text-[#D98A1C]" />
                  Add Product
                </button>
              </div>

              {showProductForm && (
                <form
                  onSubmit={handleSaveProduct}
                  className="space-y-4 rounded-2xl border border-[#D98A1C]/40 bg-white p-6 shadow-md"
                >
                  <div className="flex items-center justify-between">
                    <h2 className="font-display text-2xl font-bold text-[#3A0E14]">
                      {editingId ? 'Edit Product' : 'Add New Product'}
                    </h2>
                    <button
                      type="button"
                      onClick={() => setShowProductForm(false)}
                      className="text-[#3A0E14]/60 hover:text-[#3A0E14]"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#3A0E14]">
                        Product Title
                      </label>
                      <input
                        required
                        type="text"
                        value={productForm.name}
                        onChange={(e) =>
                          setProductForm({ ...productForm, name: e.target.value })
                        }
                        placeholder="e.g., Saffron Gud Thekua"
                        className="mt-1 w-full rounded-xl border border-[#3A0E14]/20 bg-[#FBF7F0] px-3.5 py-2 text-sm focus:border-[#8B1E2B] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#3A0E14]">
                        Category
                      </label>
                      <select
                        value={productForm.category}
                        onChange={(e) =>
                          setProductForm({ ...productForm, category: e.target.value })
                        }
                        className="mt-1 w-full rounded-xl border border-[#3A0E14]/20 bg-[#FBF7F0] px-3.5 py-2 text-sm focus:border-[#8B1E2B] focus:outline-none"
                      >
                        {CATEGORIES.filter((c) => c !== 'All').map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#3A0E14]">
                        Subtitle
                      </label>
                      <input
                        required
                        type="text"
                        value={productForm.subtitle}
                        onChange={(e) =>
                          setProductForm({ ...productForm, subtitle: e.target.value })
                        }
                        placeholder="Short flavor highlight"
                        className="mt-1 w-full rounded-xl border border-[#3A0E14]/20 bg-[#FBF7F0] px-3.5 py-2 text-sm focus:border-[#8B1E2B] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#3A0E14]">
                        Product Image
                      </label>
                      <select
                        value={productForm.image}
                        onChange={(e) =>
                          setProductForm({ ...productForm, image: e.target.value })
                        }
                        className="mt-1 w-full rounded-xl border border-[#3A0E14]/20 bg-[#FBF7F0] px-3.5 py-2 text-sm focus:border-[#8B1E2B] focus:outline-none"
                      >
                        {PRODUCT_IMAGES.map((img) => (
                          <option key={img} value={img}>
                            {img.split('/').pop()}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#3A0E14]">
                      Pack Variants &amp; Prices (₹)
                    </p>
                    <div className="mt-2 grid gap-3 sm:grid-cols-3">
                      {productForm.variants.map((v, idx) => (
                        <div
                          key={idx}
                          className="space-y-2 rounded-xl border border-[#3A0E14]/15 bg-[#FBF7F0] p-3"
                        >
                          <input
                            type="text"
                            value={v.weight}
                            onChange={(e) =>
                              handleVariantChange(idx, 'weight', e.target.value)
                            }
                            placeholder="Weight"
                            className="w-full rounded-lg border border-[#3A0E14]/15 bg-white px-2.5 py-1 text-xs font-semibold"
                          />
                          <input
                            type="number"
                            value={v.price}
                            onChange={(e) =>
                              handleVariantChange(idx, 'price', e.target.value)
                            }
                            placeholder="Price"
                            className="w-full rounded-lg border border-[#3A0E14]/15 bg-white px-2.5 py-1 text-xs"
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  <label className="flex items-center gap-2 text-xs font-semibold text-[#3A0E14]">
                    <input
                      type="checkbox"
                      checked={productForm.inStock}
                      onChange={(e) =>
                        setProductForm({ ...productForm, inStock: e.target.checked })
                      }
                    />
                    In Stock (available for purchase on Shop)
                  </label>

                  <div className="flex gap-3">
                    <button
                      type="submit"
                      className="rounded-full bg-[#3A0E14] px-6 py-2.5 text-xs font-semibold text-[#FBF7F0] hover:bg-[#8B1E2B]"
                    >
                      {editingId ? 'Save Changes' : 'Create Product'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowProductForm(false)}
                      className="rounded-full border border-[#3A0E14]/20 px-5 py-2.5 text-xs font-semibold text-[#3A0E14]"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}

              <div className="overflow-hidden rounded-2xl border border-[#3A0E14]/10 bg-white shadow-xs">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-[#FBF7F0] text-xs uppercase tracking-wider text-[#3A0E14]/70">
                      <tr>
                        <th className="px-5 py-3">Product</th>
                        <th className="px-5 py-3">Category</th>
                        <th className="px-5 py-3">Base Price</th>
                        <th className="px-5 py-3">Stock</th>
                        <th className="px-5 py-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#3A0E14]/10">
                      {products.map((p) => {
                        const inStock = p.inStock !== false;
                        return (
                          <tr key={p.id}>
                            <td className="px-5 py-3.5">
                              <div className="flex items-center gap-3">
                                <img
                                  src={p.image}
                                  alt={p.name}
                                  className="h-11 w-11 rounded-lg object-cover"
                                />
                                <div>
                                  <p className="font-semibold text-[#3A0E14]">
                                    {p.name}
                                  </p>
                                  <p className="text-xs text-[#2A1115]/60">
                                    {p.variants.map((v) => v.weight).join(' · ')}
                                  </p>
                                </div>
                              </div>
                            </td>
                            <td className="px-5 py-3.5 text-xs font-medium">
                              {p.category}
                            </td>
                            <td className="px-5 py-3.5 font-semibold">
                              ₹{p.variants[0]?.price}
                            </td>
                            <td className="px-5 py-3.5">
                              <button
                                type="button"
                                onClick={() => toggleProductStock(p.id)}
                                className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                                  inStock
                                    ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                                    : 'bg-rose-100 text-rose-800 hover:bg-rose-200'
                                }`}
                              >
                                {inStock ? 'In Stock' : 'Out of Stock'}
                              </button>
                            </td>
                            <td className="px-5 py-3.5 text-right">
                              <div className="inline-flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => openEditProduct(p)}
                                  className="rounded-lg p-1.5 text-[#3A0E14]/70 hover:bg-[#F3EAD8] hover:text-[#3A0E14]"
                                  aria-label={`Edit ${p.name}`}
                                >
                                  <Edit3 className="h-4 w-4" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => deleteProduct(p.id)}
                                  className="rounded-lg p-1.5 text-[#8B1E2B]/70 hover:bg-rose-50 hover:text-[#8B1E2B]"
                                  aria-label={`Delete ${p.name}`}
                                >
                                  <Trash2 className="h-4 w-4" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* 3. ORDERS */}
          {activeView === 'orders' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h1 className="font-display text-3xl font-bold text-[#3A0E14] sm:text-4xl">
                    Orders Management
                  </h1>
                  <p className="text-sm text-[#2A1115]/70">
                    Update order status — changes reflect immediately in Customer Order
                    History.
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {['All', ...ORDER_STATUSES].map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setOrderStatusFilter(st)}
                      className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                        orderStatusFilter === st
                          ? 'bg-[#3A0E14] text-[#FBF7F0]'
                          : 'bg-white text-[#2A1115] hover:bg-[#F3EAD8]'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>

              <div className="overflow-hidden rounded-2xl border border-[#3A0E14]/10 bg-white shadow-xs">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-[#FBF7F0] text-xs uppercase tracking-wider text-[#3A0E14]/70">
                      <tr>
                        <th className="px-5 py-3">Order #</th>
                        <th className="px-5 py-3">Customer</th>
                        <th className="px-5 py-3">Date</th>
                        <th className="px-5 py-3">Total</th>
                        <th className="px-5 py-3">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#3A0E14]/10">
                      {filteredOrders.map((order) => (
                        <tr key={order.orderNumber}>
                          <td className="px-5 py-3.5 font-semibold text-[#3A0E14]">
                            #{order.orderNumber}
                          </td>
                          <td className="px-5 py-3.5">
                            <p className="font-medium">{order.customer?.fullName}</p>
                            <p className="text-xs text-[#2A1115]/60">
                              {order.userEmail}
                            </p>
                          </td>
                          <td className="px-5 py-3.5 text-xs text-[#2A1115]/70">
                            {new Date(order.createdAt).toLocaleDateString()}
                          </td>
                          <td className="px-5 py-3.5 font-semibold">
                            ₹{order.totals?.total}
                          </td>
                          <td className="px-5 py-3.5">
                            <select
                              value={order.status}
                              onChange={(e) =>
                                updateOrderStatus(order.orderNumber, e.target.value)
                              }
                              className="rounded-lg border border-[#3A0E14]/20 bg-[#FBF7F0] px-3 py-1.5 text-xs font-semibold text-[#3A0E14] focus:border-[#8B1E2B] focus:outline-none"
                            >
                              {ORDER_STATUSES.map((status) => (
                                <option key={status} value={status}>
                                  {status}
                                </option>
                              ))}
                            </select>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* 4. PROMO CODES */}
          {activeView === 'promos' && (
            <div className="space-y-6">
              <div>
                <h1 className="font-display text-3xl font-bold text-[#3A0E14] sm:text-4xl">
                  Promo Codes
                </h1>
                <p className="text-sm text-[#2A1115]/70">
                  Create or toggle active promo codes used in the Cart &amp; Checkout.
                </p>
              </div>

              <form
                onSubmit={handleCreatePromo}
                className="grid gap-3 rounded-2xl border border-[#3A0E14]/10 bg-white p-5 shadow-xs sm:grid-cols-[1fr_130px_1.5fr_auto]"
              >
                <input
                  required
                  type="text"
                  value={promoForm.code}
                  onChange={(e) =>
                    setPromoForm({ ...promoForm, code: e.target.value.toUpperCase() })
                  }
                  placeholder="Code (e.g. HOLI20)"
                  className="rounded-xl border border-[#3A0E14]/20 bg-[#FBF7F0] px-3.5 py-2 text-sm uppercase focus:border-[#8B1E2B] focus:outline-none"
                />
                <input
                  required
                  type="number"
                  min="1"
                  max="80"
                  value={promoForm.discountPercent}
                  onChange={(e) =>
                    setPromoForm({ ...promoForm, discountPercent: e.target.value })
                  }
                  placeholder="% Off"
                  className="rounded-xl border border-[#3A0E14]/20 bg-[#FBF7F0] px-3.5 py-2 text-sm focus:border-[#8B1E2B] focus:outline-none"
                />
                <input
                  type="text"
                  value={promoForm.description}
                  onChange={(e) =>
                    setPromoForm({ ...promoForm, description: e.target.value })
                  }
                  placeholder="Short description"
                  className="rounded-xl border border-[#3A0E14]/20 bg-[#FBF7F0] px-3.5 py-2 text-sm focus:border-[#8B1E2B] focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded-full bg-[#8B1E2B] px-5 py-2 text-xs font-semibold text-[#FBF7F0] hover:bg-[#3A0E14]"
                >
                  Create Code
                </button>
              </form>
              {promoError && <p className="text-xs text-[#8B1E2B]">{promoError}</p>}

              <div className="grid gap-4 sm:grid-cols-2">
                {promoCodes.map((promo) => (
                  <div
                    key={promo.code}
                    className="flex items-center justify-between gap-4 rounded-2xl border border-[#3A0E14]/10 bg-white p-5 shadow-xs"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-base font-bold text-[#3A0E14]">
                          {promo.code}
                        </span>
                        <span className="rounded-full bg-[#F3EAD8] px-2.5 py-0.5 text-xs font-semibold text-[#8B1E2B]">
                          {promo.discountPercent}% OFF
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-[#2A1115]/70">
                        {promo.description}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => togglePromoActive(promo.code)}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                        promo.active
                          ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                          : 'bg-stone-200 text-stone-700 hover:bg-stone-300'
                      }`}
                    >
                      {promo.active ? 'Active' : 'Inactive'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 5. CUSTOMERS */}
          {activeView === 'customers' && (
            <div className="space-y-6">
              <div>
                <h1 className="font-display text-3xl font-bold text-[#3A0E14] sm:text-4xl">
                  Customers Directory
                </h1>
                <p className="text-sm text-[#2A1115]/70">
                  Registered accounts, order counts, and lifetime spend.
                </p>
              </div>

              <div className="overflow-hidden rounded-2xl border border-[#3A0E14]/10 bg-white shadow-xs">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-[#FBF7F0] text-xs uppercase tracking-wider text-[#3A0E14]/70">
                      <tr>
                        <th className="px-5 py-3">User</th>
                        <th className="px-5 py-3">Role</th>
                        <th className="px-5 py-3">Addresses</th>
                        <th className="px-5 py-3">Orders</th>
                        <th className="px-5 py-3">Total Spent</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#3A0E14]/10">
                      {customerSummaries.map((u) => (
                        <tr key={u.id}>
                          <td className="px-5 py-3.5">
                            <p className="font-semibold text-[#3A0E14]">{u.name}</p>
                            <p className="text-xs text-[#2A1115]/60">{u.email}</p>
                          </td>
                          <td className="px-5 py-3.5">
                            <span
                              className={`rounded-full px-2.5 py-0.5 text-xs font-semibold uppercase ${
                                u.role === 'admin'
                                  ? 'bg-[#3A0E14] text-[#D98A1C]'
                                  : 'bg-[#F3EAD8] text-[#3A0E14]'
                              }`}
                            >
                              {u.role}
                            </span>
                          </td>
                          <td className="px-5 py-3.5 text-xs">
                            {u.addresses?.length || 0} saved
                          </td>
                          <td className="px-5 py-3.5 font-medium">{u.ordersCount}</td>
                          <td className="px-5 py-3.5 font-semibold">
                            ₹{u.totalSpent.toLocaleString('en-IN')}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* 6. INQUIRIES */}
          {activeView === 'inquiries' && (
            <div className="space-y-6">
              <div>
                <h1 className="font-display text-3xl font-bold text-[#3A0E14] sm:text-4xl">
                  Customer Inquiries
                </h1>
                <p className="text-sm text-[#2A1115]/70">
                  Messages submitted via the Contact &amp; Bulk Gifting page.
                </p>
              </div>

              <div className="space-y-4">
                {inquiries.map((inq) => (
                  <div
                    key={inq.id}
                    className="rounded-2xl border border-[#3A0E14]/10 bg-white p-5 shadow-xs"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#8B1E2B]">
                          {inq.topic}
                        </p>
                        <h3 className="mt-1 font-display text-2xl font-bold text-[#3A0E14]">
                          {inq.name}{' '}
                          <span className="font-sans text-xs font-normal text-[#2A1115]/60">
                            ({inq.email})
                          </span>
                        </h3>
                      </div>

                      <select
                        value={inq.status}
                        onChange={(e) => updateInquiryStatus(inq.id, e.target.value)}
                        className="rounded-lg border border-[#3A0E14]/20 bg-[#FBF7F0] px-3 py-1.5 text-xs font-semibold text-[#3A0E14]"
                      >
                        <option value="New">New</option>
                        <option value="Replied">Replied</option>
                        <option value="Archived">Archived</option>
                      </select>
                    </div>
                    <p className="mt-3 text-sm text-[#2A1115]/80">{inq.message}</p>
                    <p className="mt-2 text-[11px] text-[#2A1115]/50">
                      Received {new Date(inq.createdAt).toLocaleString()}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 7. KITCHEN SETTINGS */}
          {activeView === 'settings' && (
            <div className="space-y-6">
              <div>
                <h1 className="font-display text-3xl font-bold text-[#3A0E14] sm:text-4xl">
                  Kitchen &amp; Store Settings
                </h1>
                <p className="text-sm text-[#2A1115]/70">
                  Configure the announcement banner, shipping rules, or restore defaults.
                </p>
              </div>

              <form
                onSubmit={handleSaveSettings}
                className="space-y-5 rounded-2xl border border-[#3A0E14]/10 bg-white p-6 shadow-xs"
              >
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#3A0E14]">
                    Top Announcement Bar Text
                  </label>
                  <input
                    type="text"
                    value={settings.announcementText}
                    onChange={(e) =>
                      updateSettings({ announcementText: e.target.value })
                    }
                    className="mt-1.5 w-full rounded-xl border border-[#3A0E14]/20 bg-[#FBF7F0] px-4 py-2.5 text-sm focus:border-[#8B1E2B] focus:outline-none"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#3A0E14]">
                      Free Shipping Threshold (₹)
                    </label>
                    <input
                      type="number"
                      min="0"
                      value={settings.freeShippingThreshold}
                      onChange={(e) =>
                        updateSettings({
                          freeShippingThreshold: Number(e.target.value) || 0,
                        })
                      }
                      className="mt-1.5 w-full rounded-xl border border-[#3A0E14]/20 bg-[#FBF7F0] px-4 py-2.5 text-sm focus:border-[#8B1E2B] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#3A0E14]">
                      Standard Shipping Fee (₹)
                    </label>
                    <input
                      type="number"
                      min="0"
                      value={settings.shippingFee}
                      onChange={(e) =>
                        updateSettings({ shippingFee: Number(e.target.value) || 0 })
                      }
                      className="mt-1.5 w-full rounded-xl border border-[#3A0E14]/20 bg-[#FBF7F0] px-4 py-2.5 text-sm focus:border-[#8B1E2B] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#3A0E14]/10 pt-4">
                  <div className="flex items-center gap-3">
                    <button
                      type="submit"
                      className="rounded-full bg-[#3A0E14] px-6 py-2.5 text-xs font-semibold text-[#FBF7F0] hover:bg-[#8B1E2B]"
                    >
                      Save Settings
                    </button>
                    {settingsSaved && (
                      <span className="text-xs font-semibold text-emerald-700">
                        Settings saved!
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={resetDemoData}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#8B1E2B]/30 px-4 py-2 text-xs font-semibold text-[#8B1E2B] hover:bg-[#F3EAD8]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Restore Default Data
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
