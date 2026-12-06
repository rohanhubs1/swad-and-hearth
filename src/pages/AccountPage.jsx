import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  Heart,
  LogOut,
  MapPin,
  Package,
  Plus,
  ShoppingBag,
  Trash2,
  User,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';

const STATUS_BADGE = {
  Confirmed: 'bg-amber-100 text-amber-900',
  Preparing: 'bg-sky-100 text-sky-900',
  Shipped: 'bg-indigo-100 text-indigo-900',
  Delivered: 'bg-emerald-100 text-emerald-900',
  Cancelled: 'bg-rose-100 text-rose-900',
};

export default function AccountPage() {
  const {
    currentUser,
    logout,
    orders,
    products,
    wishlist,
    toggleWishlist,
    addToCart,
    addAddress,
    deleteAddress,
    setDefaultAddress,
  } = useStore();

  const [activeTab, setActiveTab] = useState('profile');
  const [showAddrForm, setShowAddrForm] = useState(false);
  const [addrForm, setAddrForm] = useState({
    label: 'Home',
    fullName: currentUser?.name || '',
    phone: currentUser?.phone || '',
    address: '',
    city: '',
    pincode: '',
    isDefault: false,
  });

  const userOrders = useMemo(() => {
    if (!currentUser) return [];
    return orders.filter(
      (o) => o.userEmail?.toLowerCase() === currentUser.email.toLowerCase()
    );
  }, [orders, currentUser]);

  const wishlistedProducts = useMemo(
    () => products.filter((p) => wishlist.includes(p.id)),
    [products, wishlist]
  );

  const handleAddAddress = (e) => {
    e.preventDefault();
    addAddress(addrForm);
    setAddrForm({
      label: 'Home',
      fullName: currentUser?.name || '',
      phone: currentUser?.phone || '',
      address: '',
      city: '',
      pincode: '',
      isDefault: false,
    });
    setShowAddrForm(false);
  };

  if (!currentUser) return null;

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-[#3A0E14] p-6 text-[#FBF7F0] shadow-md sm:p-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D98A1C]">
            Customer Portal
          </p>
          <h1 className="mt-1 font-display text-3xl font-bold sm:text-4xl">
            Namaste, {currentUser.name}
          </h1>
          <p className="mt-1 text-sm text-[#FBF7F0]/75">{currentUser.email}</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {currentUser.role === 'admin' && (
            <Link
              to="/admin"
              className="rounded-full bg-[#D98A1C] px-5 py-2 text-xs font-bold text-[#3A0E14] transition hover:bg-[#FBF7F0]"
            >
              Open Admin Dashboard
            </Link>
          )}
          <button
            type="button"
            onClick={logout}
            className="inline-flex items-center gap-2 rounded-full border border-[#FBF7F0]/30 px-4 py-2 text-xs font-semibold text-[#FBF7F0] transition hover:border-[#D98A1C] hover:text-[#D98A1C]"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign Out
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-8 flex flex-wrap gap-2 border-b border-[#3A0E14]/10 pb-3">
        <button
          type="button"
          onClick={() => setActiveTab('profile')}
          className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold transition ${
            activeTab === 'profile'
              ? 'bg-[#3A0E14] text-[#FBF7F0]'
              : 'bg-white text-[#2A1115] hover:bg-[#F3EAD8]'
          }`}
        >
          <User className="h-4 w-4" />
          Profile &amp; Saved Addresses
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('orders')}
          className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold transition ${
            activeTab === 'orders'
              ? 'bg-[#3A0E14] text-[#FBF7F0]'
              : 'bg-white text-[#2A1115] hover:bg-[#F3EAD8]'
          }`}
        >
          <Package className="h-4 w-4" />
          Order History ({userOrders.length})
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('wishlist')}
          className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold transition ${
            activeTab === 'wishlist'
              ? 'bg-[#3A0E14] text-[#FBF7F0]'
              : 'bg-white text-[#2A1115] hover:bg-[#F3EAD8]'
          }`}
        >
          <Heart className="h-4 w-4" />
          Wishlist ({wishlistedProducts.length})
        </button>
      </div>

      {/* Tab 1: Profile & Saved Addresses */}
      {activeTab === 'profile' && (
        <div className="mt-8 grid gap-8 lg:grid-cols-[0.9fr_1.3fr]">
          <div className="h-fit rounded-2xl border border-[#3A0E14]/10 bg-white p-6 shadow-xs">
            <h2 className="font-display text-2xl font-bold text-[#3A0E14]">
              Account Details
            </h2>
            <dl className="mt-4 space-y-3 text-sm">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-[#8B1E2B]">
                  Full Name
                </dt>
                <dd className="mt-0.5 font-medium text-[#2A1115]">{currentUser.name}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-[#8B1E2B]">
                  Email
                </dt>
                <dd className="mt-0.5 font-medium text-[#2A1115]">{currentUser.email}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-[#8B1E2B]">
                  Phone
                </dt>
                <dd className="mt-0.5 font-medium text-[#2A1115]">
                  {currentUser.phone || 'Not provided'}
                </dd>
              </div>
            </dl>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-2xl font-bold text-[#3A0E14]">
                Saved Addresses
              </h2>
              <button
                type="button"
                onClick={() => setShowAddrForm((p) => !p)}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#8B1E2B] px-4 py-2 text-xs font-semibold text-[#FBF7F0] hover:bg-[#3A0E14]"
              >
                <Plus className="h-3.5 w-3.5" />
                {showAddrForm ? 'Cancel' : 'Add Address'}
              </button>
            </div>

            {showAddrForm && (
              <form
                onSubmit={handleAddAddress}
                className="space-y-4 rounded-2xl border border-[#D98A1C]/40 bg-white p-5 shadow-xs"
              >
                <div className="grid gap-3 sm:grid-cols-2">
                  <input
                    required
                    type="text"
                    value={addrForm.label}
                    onChange={(e) => setAddrForm({ ...addrForm, label: e.target.value })}
                    placeholder="Label (e.g., Home, Office)"
                    className="rounded-xl border border-[#3A0E14]/20 bg-[#FBF7F0] px-3.5 py-2 text-sm focus:border-[#8B1E2B] focus:outline-none"
                  />
                  <input
                    required
                    type="text"
                    value={addrForm.fullName}
                    onChange={(e) =>
                      setAddrForm({ ...addrForm, fullName: e.target.value })
                    }
                    placeholder="Recipient Name"
                    className="rounded-xl border border-[#3A0E14]/20 bg-[#FBF7F0] px-3.5 py-2 text-sm focus:border-[#8B1E2B] focus:outline-none"
                  />
                </div>
                <input
                  required
                  type="text"
                  value={addrForm.address}
                  onChange={(e) => setAddrForm({ ...addrForm, address: e.target.value })}
                  placeholder="Street Address"
                  className="w-full rounded-xl border border-[#3A0E14]/20 bg-[#FBF7F0] px-3.5 py-2 text-sm focus:border-[#8B1E2B] focus:outline-none"
                />
                <div className="grid gap-3 sm:grid-cols-3">
                  <input
                    required
                    type="tel"
                    value={addrForm.phone}
                    onChange={(e) => setAddrForm({ ...addrForm, phone: e.target.value })}
                    placeholder="Phone"
                    className="rounded-xl border border-[#3A0E14]/20 bg-[#FBF7F0] px-3.5 py-2 text-sm focus:border-[#8B1E2B] focus:outline-none"
                  />
                  <input
                    required
                    type="text"
                    value={addrForm.city}
                    onChange={(e) => setAddrForm({ ...addrForm, city: e.target.value })}
                    placeholder="City"
                    className="rounded-xl border border-[#3A0E14]/20 bg-[#FBF7F0] px-3.5 py-2 text-sm focus:border-[#8B1E2B] focus:outline-none"
                  />
                  <input
                    required
                    type="text"
                    value={addrForm.pincode}
                    onChange={(e) => setAddrForm({ ...addrForm, pincode: e.target.value })}
                    placeholder="PIN Code"
                    className="rounded-xl border border-[#3A0E14]/20 bg-[#FBF7F0] px-3.5 py-2 text-sm focus:border-[#8B1E2B] focus:outline-none"
                  />
                </div>
                <label className="flex items-center gap-2 text-xs font-medium text-[#3A0E14]">
                  <input
                    type="checkbox"
                    checked={addrForm.isDefault}
                    onChange={(e) =>
                      setAddrForm({ ...addrForm, isDefault: e.target.checked })
                    }
                  />
                  Set as default delivery address (pre-fills Checkout)
                </label>
                <button
                  type="submit"
                  className="rounded-full bg-[#3A0E14] px-5 py-2 text-xs font-semibold text-[#FBF7F0] hover:bg-[#8B1E2B]"
                >
                  Save Address
                </button>
              </form>
            )}

            {currentUser.addresses.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-[#3A0E14]/20 bg-white/60 p-8 text-center text-sm text-[#2A1115]/70">
                No saved addresses yet. Add one to pre-fill Checkout!
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2">
                {currentUser.addresses.map((addr) => (
                  <div
                    key={addr.id}
                    className={`flex flex-col justify-between rounded-2xl border bg-white p-5 shadow-xs ${
                      addr.isDefault ? 'border-[#D98A1C]' : 'border-[#3A0E14]/10'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#8B1E2B]">
                          <MapPin className="h-3.5 w-3.5 text-[#D98A1C]" />
                          {addr.label}
                        </span>
                        {addr.isDefault && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800">
                            <CheckCircle2 className="h-3 w-3" /> Default
                          </span>
                        )}
                      </div>
                      <p className="mt-2 font-semibold text-[#3A0E14]">
                        {addr.fullName}
                      </p>
                      <p className="mt-1 text-xs text-[#2A1115]/75">
                        {addr.address}, {addr.city} — {addr.pincode}
                      </p>
                      <p className="mt-1 text-xs text-[#2A1115]/65">{addr.phone}</p>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-[#3A0E14]/10 pt-3">
                      {!addr.isDefault ? (
                        <button
                          type="button"
                          onClick={() => setDefaultAddress(addr.id)}
                          className="text-xs font-semibold text-[#8B1E2B] hover:underline"
                        >
                          Set as Default
                        </button>
                      ) : (
                        <span className="text-[11px] text-[#2A1115]/50">
                          Used at Checkout
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={() => deleteAddress(addr.id)}
                        className="text-[#2A1115]/45 hover:text-[#8B1E2B]"
                        aria-label="Delete address"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tab 2: Order History */}
      {activeTab === 'orders' && (
        <div className="mt-8 space-y-4">
          {userOrders.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#3A0E14]/20 bg-white/60 p-10 text-center">
              <p className="font-display text-2xl font-bold text-[#3A0E14]">
                No orders yet
              </p>
              <p className="mt-1 text-sm text-[#2A1115]/70">
                Place an order at Checkout to see it tracked here.
              </p>
              <Link
                to="/shop"
                className="mt-4 inline-block rounded-full bg-[#3A0E14] px-6 py-2.5 text-xs font-semibold text-[#FBF7F0]"
              >
                Explore Sweets
              </Link>
            </div>
          ) : (
            userOrders.map((order) => (
              <div
                key={order.orderNumber}
                className="rounded-2xl border border-[#3A0E14]/10 bg-white p-6 shadow-xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#3A0E14]/10 pb-4">
                  <div>
                    <p className="font-display text-2xl font-bold text-[#3A0E14]">
                      Order #{order.orderNumber}
                    </p>
                    <p className="text-xs text-[#2A1115]/65">
                      Placed on {new Date(order.createdAt).toLocaleDateString()} ·{' '}
                      {order.customer?.city}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        STATUS_BADGE[order.status] || 'bg-[#F3EAD8] text-[#3A0E14]'
                      }`}
                    >
                      {order.status}
                    </span>
                    <span className="text-base font-bold text-[#3A0E14]">
                      ₹{order.totals?.total}
                    </span>
                  </div>
                </div>

                <ul className="mt-4 space-y-2 text-sm">
                  {order.items.map((item) => (
                    <li
                      key={item.key}
                      className="flex items-center justify-between text-[#2A1115]/85"
                    >
                      <span>
                        {item.name} ({item.weight}) × {item.quantity}
                      </span>
                      <span className="font-semibold">
                        ₹{item.price * item.quantity}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))
          )}
        </div>
      )}

      {/* Tab 3: Wishlist */}
      {activeTab === 'wishlist' && (
        <div className="mt-8">
          {wishlistedProducts.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#3A0E14]/20 bg-white/60 p-10 text-center">
              <p className="font-display text-2xl font-bold text-[#3A0E14]">
                Your wishlist is empty
              </p>
              <p className="mt-1 text-sm text-[#2A1115]/70">
                Tap the heart icon on any Thekua or Gujiya box to save it here.
              </p>
              <Link
                to="/shop"
                className="mt-4 inline-block rounded-full bg-[#3A0E14] px-6 py-2.5 text-xs font-semibold text-[#FBF7F0]"
              >
                Browse Shop
              </Link>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {wishlistedProducts.map((product) => (
                <div
                  key={product.id}
                  className="flex flex-col overflow-hidden rounded-2xl border border-[#3A0E14]/10 bg-white shadow-xs"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="aspect-[4/3] w-full object-cover"
                  />
                  <div className="flex flex-1 flex-col p-5">
                    <Link
                      to={`/product/${product.slug}`}
                      className="font-display text-2xl font-bold text-[#3A0E14] hover:text-[#8B1E2B]"
                    >
                      {product.name}
                    </Link>
                    <p className="mt-1 text-xs text-[#2A1115]/70">{product.subtitle}</p>
                    <div className="mt-auto flex items-center justify-between gap-2 pt-4">
                      <button
                        type="button"
                        onClick={() => addToCart(product, product.variants[0], 1)}
                        disabled={product.inStock === false}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#8B1E2B] px-4 py-2 text-xs font-semibold text-[#FBF7F0] hover:bg-[#3A0E14] disabled:opacity-45"
                      >
                        <ShoppingBag className="h-3.5 w-3.5 text-[#D98A1C]" />
                        {product.inStock === false ? 'Out of Stock' : 'Add to Cart'}
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleWishlist(product.id)}
                        className="text-xs font-semibold text-[#8B1E2B] hover:underline"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
