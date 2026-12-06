import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  MessageCircle,
  ShoppingBag,
  Tag,
  ArrowRight,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { BRAND } from '../data/products';

export default function CheckoutPage() {
  const {
    currentUser,
    cart,
    promoCode,
    applyPromoCode,
    removePromoCode,
    totals,
    lastOrder,
    placeSimulatedOrder,
  } = useStore();

  const [customer, setCustomer] = useState({
    fullName: '',
    phone: '',
    email: '',
    address: '',
    city: '',
    pincode: '',
    notes: '',
  });

  useEffect(() => {
    if (!currentUser) return;
    const defaultAddr =
      currentUser.addresses?.find((a) => a.isDefault) || currentUser.addresses?.[0];
    setCustomer((prev) => ({
      ...prev,
      fullName: prev.fullName || defaultAddr?.fullName || currentUser.name || '',
      phone: prev.phone || defaultAddr?.phone || currentUser.phone || '',
      email: prev.email || currentUser.email || '',
      address: prev.address || defaultAddr?.address || '',
      city: prev.city || defaultAddr?.city || '',
      pincode: prev.pincode || defaultAddr?.pincode || '',
    }));
  }, [currentUser]);
  const [promoInput, setPromoInput] = useState(promoCode || '');
  const [promoMessage, setPromoMessage] = useState('');
  const [showWhatsAppPreview, setShowWhatsAppPreview] = useState(false);

  const whatsappText = useMemo(() => {
    const activeItems = cart.length > 0 ? cart : lastOrder?.items || [];
    const activeTotal = cart.length > 0 ? totals.total : lastOrder?.totals?.total || 0;
    const lines = [
      `Namaste Swad & Hearth (${BRAND.handle})!`,
      `I would like to place an order:`,
      ...activeItems.map(
        (i) => `• ${i.name} (${i.weight}) × ${i.quantity} = ₹${i.price * i.quantity}`
      ),
      `Total: ₹${activeTotal}`,
      customer.fullName ? `Name: ${customer.fullName}` : '',
      customer.city ? `City: ${customer.city}` : '',
    ].filter(Boolean);
    return lines.join('\n');
  }, [cart, lastOrder, totals.total, customer.fullName, customer.city]);

  const handlePromo = (e) => {
    e.preventDefault();
    const res = applyPromoCode(promoInput);
    setPromoMessage(res.message);
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (cart.length === 0) return;
    placeSimulatedOrder(customer);
  };

  // Simulated Order Confirmation View
  if (cart.length === 0 && lastOrder) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <div className="rounded-3xl border border-[#D98A1C]/40 bg-white p-8 shadow-lg sm:p-10">
          <div className="flex items-center gap-3 text-emerald-700">
            <CheckCircle2 className="h-9 w-9 shrink-0" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest">
                Order Confirmed
              </p>
              <h1 className="font-display text-3xl font-bold text-[#3A0E14]">
                Order #{lastOrder.orderNumber}
              </h1>
            </div>
          </div>

          <p className="mt-4 text-sm text-[#2A1115]/80">
            Thank you, <span className="font-semibold">{lastOrder.customer.fullName}</span>!
            Your order has been confirmed and queued for small-batch preparation.
          </p>

          <div className="mt-6 rounded-2xl bg-[#FBF7F0] p-5">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[#8B1E2B]">
              Order Summary
            </h2>
            <ul className="mt-3 divide-y divide-[#3A0E14]/10 text-sm">
              {lastOrder.items.map((item) => (
                <li key={item.key} className="flex justify-between py-2.5">
                  <span>
                    {item.name} ({item.weight}) × {item.quantity}
                  </span>
                  <span className="font-semibold">₹{item.price * item.quantity}</span>
                </li>
              ))}
            </ul>
            <div className="mt-3 space-y-1 border-t border-[#3A0E14]/10 pt-3 text-sm">
              {lastOrder.totals.discount > 0 && (
                <div className="flex justify-between text-emerald-700">
                  <span>Promo ({lastOrder.promoCode})</span>
                  <span>-₹{lastOrder.totals.discount}</span>
                </div>
              )}
              <div className="flex justify-between text-[#2A1115]/75">
                <span>Shipping</span>
                <span>
                  {lastOrder.totals.shipping === 0
                    ? 'FREE'
                    : `₹${lastOrder.totals.shipping}`}
                </span>
              </div>
              <div className="flex justify-between text-base font-bold text-[#3A0E14]">
                <span>Total Paid</span>
                <span>₹{lastOrder.totals.total}</span>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 rounded-full bg-[#3A0E14] px-6 py-3 text-sm font-semibold text-[#FBF7F0] hover:bg-[#8B1E2B]"
            >
              Continue Shopping <ArrowRight className="h-4 w-4" />
            </Link>
            <button
              type="button"
              onClick={() => setShowWhatsAppPreview((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-full border border-emerald-700/30 bg-emerald-50 px-5 py-3 text-sm font-semibold text-emerald-800 hover:bg-emerald-100"
            >
              <MessageCircle className="h-4 w-4" />
              {showWhatsAppPreview ? 'Hide' : 'Preview'} WhatsApp Order
            </button>
          </div>

          {showWhatsAppPreview && (
            <div className="mt-5 rounded-2xl border border-emerald-700/20 bg-emerald-50/70 p-4 text-xs text-emerald-950">
              <p className="font-semibold">
                WhatsApp Order Preview ({BRAND.phone})
              </p>
              <pre className="mt-2 whitespace-pre-wrap font-sans leading-relaxed">
                {whatsappText}
              </pre>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <ShoppingBag className="mx-auto h-12 w-12 text-[#8B1E2B]" />
        <h1 className="mt-4 font-display text-4xl font-bold text-[#3A0E14]">
          Your Basket is Empty
        </h1>
        <p className="mt-2 text-sm text-[#2A1115]/75">
          Add some Thekua or Gujiya boxes before proceeding to checkout.
        </p>
        <Link
          to="/shop"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#3A0E14] px-7 py-3 text-sm font-semibold text-[#FBF7F0]"
        >
          Browse Shop
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8B1E2B]">
          Express Dispatch
        </p>
        <h1 className="mt-1 font-display text-4xl font-bold text-[#3A0E14]">
          Checkout
        </h1>
        <p className="mt-2 text-sm text-[#2A1115]/75">
          Complete your delivery details below for fresh small-batch dispatch.
        </p>
      </div>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1.2fr_0.9fr]">
        {/* Shipping Form */}
        <form
          onSubmit={handlePlaceOrder}
          className="space-y-5 rounded-3xl border border-[#3A0E14]/10 bg-white p-6 shadow-xs sm:p-8"
        >
          <h2 className="font-display text-2xl font-bold text-[#3A0E14]">
            Delivery Details
          </h2>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#3A0E14]">
                Full Name
              </label>
              <input
                required
                type="text"
                value={customer.fullName}
                onChange={(e) => setCustomer({ ...customer, fullName: e.target.value })}
                placeholder="Priya Verma"
                className="mt-1.5 w-full rounded-xl border border-[#3A0E14]/20 bg-[#FBF7F0] px-4 py-2.5 text-sm focus:border-[#8B1E2B] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#3A0E14]">
                Phone Number
              </label>
              <input
                required
                type="tel"
                value={customer.phone}
                onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                placeholder="+91 90000 00000"
                className="mt-1.5 w-full rounded-xl border border-[#3A0E14]/20 bg-[#FBF7F0] px-4 py-2.5 text-sm focus:border-[#8B1E2B] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#3A0E14]">
              Email
            </label>
            <input
              required
              type="email"
              value={customer.email}
              onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
              placeholder="priya@example.com"
              className="mt-1.5 w-full rounded-xl border border-[#3A0E14]/20 bg-[#FBF7F0] px-4 py-2.5 text-sm focus:border-[#8B1E2B] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#3A0E14]">
              Street Address
            </label>
            <input
              required
              type="text"
              value={customer.address}
              onChange={(e) => setCustomer({ ...customer, address: e.target.value })}
              placeholder="House 00, Example Courtyard, Sector 0"
              className="mt-1.5 w-full rounded-xl border border-[#3A0E14]/20 bg-[#FBF7F0] px-4 py-2.5 text-sm focus:border-[#8B1E2B] focus:outline-none"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#3A0E14]">
                City
              </label>
              <input
                required
                type="text"
                value={customer.city}
                onChange={(e) => setCustomer({ ...customer, city: e.target.value })}
                placeholder="Patna"
                className="mt-1.5 w-full rounded-xl border border-[#3A0E14]/20 bg-[#FBF7F0] px-4 py-2.5 text-sm focus:border-[#8B1E2B] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#3A0E14]">
                PIN Code
              </label>
              <input
                required
                type="text"
                value={customer.pincode}
                onChange={(e) => setCustomer({ ...customer, pincode: e.target.value })}
                placeholder="000000"
                className="mt-1.5 w-full rounded-xl border border-[#3A0E14]/20 bg-[#FBF7F0] px-4 py-2.5 text-sm focus:border-[#8B1E2B] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#3A0E14]">
              Gift Note (Optional)
            </label>
            <textarea
              rows={2}
              value={customer.notes}
              onChange={(e) => setCustomer({ ...customer, notes: e.target.value })}
              placeholder="Wishing you a joyful festive season!"
              className="mt-1.5 w-full rounded-xl border border-[#3A0E14]/20 bg-[#FBF7F0] px-4 py-2.5 text-sm focus:border-[#8B1E2B] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="submit"
              className="flex-1 rounded-full bg-[#8B1E2B] px-6 py-3.5 text-sm font-semibold text-[#FBF7F0] shadow-md transition hover:bg-[#3A0E14]"
            >
              Confirm Order · ₹{totals.total}
            </button>
            <button
              type="button"
              onClick={() => setShowWhatsAppPreview((p) => !p)}
              className="inline-flex items-center gap-2 rounded-full border border-emerald-700/30 bg-emerald-50 px-5 py-3.5 text-sm font-semibold text-emerald-800 transition hover:bg-emerald-100"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Preview
            </button>
          </div>

          {showWhatsAppPreview && (
            <div className="rounded-2xl border border-emerald-700/20 bg-emerald-50/70 p-4 text-xs text-emerald-950">
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold">
                  WhatsApp Order Preview ({BRAND.phone})
                </span>
                <a
                  href={`https://wa.me/${BRAND.whatsappDigits}?text=${encodeURIComponent(
                    whatsappText
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-emerald-800 underline"
                >
                  Open wa.me link
                </a>
              </div>
              <pre className="mt-2 whitespace-pre-wrap font-sans leading-relaxed">
                {whatsappText}
              </pre>
            </div>
          )}
        </form>

        {/* Order Summary Sidebar */}
        <aside className="h-fit rounded-3xl border border-[#3A0E14]/10 bg-white p-6 shadow-xs sm:p-8">
          <h2 className="font-display text-2xl font-bold text-[#3A0E14]">
            Order Summary
          </h2>

          <ul className="mt-4 divide-y divide-[#3A0E14]/10">
            {cart.map((item) => (
              <li key={item.key} className="flex items-center gap-3 py-3">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-14 w-14 rounded-lg object-cover"
                />
                <div className="flex-1 text-sm">
                  <p className="font-semibold text-[#3A0E14]">{item.name}</p>
                  <p className="text-xs text-[#2A1115]/65">
                    {item.weight} × {item.quantity}
                  </p>
                </div>
                <span className="text-sm font-bold text-[#3A0E14]">
                  ₹{item.price * item.quantity}
                </span>
              </li>
            ))}
          </ul>

          {/* Promo code */}
          <form onSubmit={handlePromo} className="mt-5 flex gap-2">
            <div className="relative flex-1">
              <Tag className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8B1E2B]/70" />
              <input
                type="text"
                value={promoInput}
                onChange={(e) => setPromoInput(e.target.value)}
                placeholder={`Try ${BRAND.promoCode}`}
                className="w-full rounded-lg border border-[#3A0E14]/20 bg-[#FBF7F0] py-2 pl-9 pr-3 text-xs uppercase focus:border-[#8B1E2B] focus:outline-none"
              />
            </div>
            {totals.hasPromo ? (
              <button
                type="button"
                onClick={() => {
                  removePromoCode();
                  setPromoInput('');
                  setPromoMessage('');
                }}
                className="rounded-lg border border-[#8B1E2B]/30 px-3 py-2 text-xs font-semibold text-[#8B1E2B]"
              >
                Remove
              </button>
            ) : (
              <button
                type="submit"
                className="rounded-lg bg-[#3A0E14] px-4 py-2 text-xs font-semibold text-[#FBF7F0]"
              >
                Apply
              </button>
            )}
          </form>
          {promoMessage && (
            <p className="mt-1.5 text-xs text-[#8B1E2B]">{promoMessage}</p>
          )}

          <div className="mt-5 space-y-2 border-t border-[#3A0E14]/10 pt-4 text-sm">
            <div className="flex justify-between text-[#2A1115]/75">
              <span>Subtotal</span>
              <span>₹{totals.subtotal}</span>
            </div>
            {totals.hasPromo && (
              <div className="flex justify-between font-medium text-emerald-700">
                <span>Promo ({promoCode} · {totals.discountPercent}% off)</span>
                <span>-₹{totals.discount}</span>
              </div>
            )}
            <div className="flex justify-between text-[#2A1115]/75">
              <span>Shipping</span>
              <span>{totals.shipping === 0 ? 'FREE' : `₹${totals.shipping}`}</span>
            </div>
            <div className="flex justify-between border-t border-[#3A0E14]/10 pt-3 text-lg font-bold text-[#3A0E14]">
              <span>Total</span>
              <span>₹{totals.total}</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
