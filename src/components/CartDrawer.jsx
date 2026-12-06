import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus, ShoppingBag, Tag, Trash2, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { BRAND } from '../data/products';

export default function CartDrawer() {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    updateCartQuantity,
    removeFromCart,
    promoCode,
    applyPromoCode,
    removePromoCode,
    totals,
  } = useStore();

  const [promoInput, setPromoInput] = useState(promoCode || '');
  const [promoFeedback, setPromoFeedback] = useState(null);

  if (!isCartOpen) return null;

  const freeShippingRemaining = Math.max(0, 999 - (totals.subtotal - totals.discount));

  const handlePromoSubmit = (e) => {
    e.preventDefault();
    const res = applyPromoCode(promoInput);
    setPromoFeedback(res);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#3A0E14]/50 backdrop-blur-xs transition-opacity"
        onClick={() => setIsCartOpen(false)}
      />

      {/* Drawer panel */}
      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#FBF7F0] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#3A0E14]/10 px-6 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#8B1E2B]" />
            <h2 className="font-display text-2xl font-bold text-[#3A0E14]">
              Your Hearth Basket
            </h2>
            <span className="rounded-full bg-[#F3EAD8] px-2.5 py-0.5 text-xs font-semibold text-[#3A0E14]">
              {totals.itemCount}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setIsCartOpen(false)}
            className="rounded-full p-2 text-[#3A0E14]/70 transition hover:bg-[#F3EAD8] hover:text-[#3A0E14]"
            aria-label="Close Cart"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Free shipping progress */}
        {cart.length > 0 && (
          <div className="border-b border-[#D98A1C]/20 bg-[#F3EAD8]/70 px-6 py-2.5 text-xs text-[#3A0E14]">
            {freeShippingRemaining === 0 ? (
              <p className="font-medium text-[#8B1E2B]">
                Complimentary insured shipping unlocked!
              </p>
            ) : (
              <p>
                Add <span className="font-bold">₹{freeShippingRemaining}</span> more for
                complimentary shipping.
              </p>
            )}
          </div>
        )}

        {/* Cart items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#F3EAD8] text-[#8B1E2B]">
                <ShoppingBag className="h-7 w-7" />
              </div>
              <h3 className="mt-4 font-display text-2xl font-semibold text-[#3A0E14]">
                Your basket is empty
              </h3>
              <p className="mt-2 max-w-xs text-sm text-[#2A1115]/70">
                Explore our fresh small-batch Atta Thekua, Suji Coconut Thekua, and Festive
                Gujiya boxes.
              </p>
              <Link
                to="/shop"
                onClick={() => setIsCartOpen(false)}
                className="mt-6 rounded-full bg-[#3A0E14] px-6 py-2.5 text-sm font-semibold text-[#FBF7F0] transition hover:bg-[#8B1E2B]"
              >
                Browse the Shop
              </Link>
            </div>
          ) : (
            <ul className="space-y-4">
              {cart.map((item) => (
                <li
                  key={item.key}
                  className="flex gap-4 rounded-xl border border-[#3A0E14]/10 bg-white p-3.5 shadow-xs"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-20 w-20 shrink-0 rounded-lg object-cover"
                  />
                  <div className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <Link
                          to={`/product/${item.slug}`}
                          onClick={() => setIsCartOpen(false)}
                          className="font-display text-lg font-bold leading-tight text-[#3A0E14] hover:text-[#8B1E2B]"
                        >
                          {item.name}
                        </Link>
                        <p className="mt-0.5 text-xs text-[#2A1115]/65">
                          {item.weight} · {item.pieces}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.key)}
                        className="text-[#2A1115]/40 transition hover:text-[#8B1E2B]"
                        aria-label={`Remove ${item.name}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-auto flex items-center justify-between pt-3">
                      <div className="inline-flex items-center rounded-full border border-[#3A0E14]/15 bg-[#FBF7F0]">
                        <button
                          type="button"
                          onClick={() => updateCartQuantity(item.key, -1)}
                          className="p-1.5 text-[#3A0E14] hover:text-[#8B1E2B]"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-7 text-center text-xs font-semibold text-[#3A0E14]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateCartQuantity(item.key, 1)}
                          className="p-1.5 text-[#3A0E14] hover:text-[#8B1E2B]"
                          aria-label="Increase quantity"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <span className="text-sm font-bold text-[#3A0E14]">
                        ₹{item.price * item.quantity}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer summary */}
        {cart.length > 0 && (
          <div className="border-t border-[#3A0E14]/10 bg-white px-6 py-5">
            {/* Promo code form */}
            <form onSubmit={handlePromoSubmit} className="mb-4">
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Tag className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8B1E2B]/70" />
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder={`Promo code (${BRAND.promoCode})`}
                    className="w-full rounded-lg border border-[#3A0E14]/20 bg-[#FBF7F0] py-2 pl-9 pr-3 text-xs font-medium uppercase text-[#3A0E14] placeholder:normal-case focus:border-[#8B1E2B] focus:outline-none"
                  />
                </div>
                {totals.hasPromo ? (
                  <button
                    type="button"
                    onClick={() => {
                      removePromoCode();
                      setPromoInput('');
                      setPromoFeedback(null);
                    }}
                    className="rounded-lg border border-[#8B1E2B]/30 px-3 py-2 text-xs font-semibold text-[#8B1E2B] hover:bg-[#F3EAD8]"
                  >
                    Remove
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="rounded-lg bg-[#3A0E14] px-4 py-2 text-xs font-semibold text-[#FBF7F0] transition hover:bg-[#8B1E2B]"
                  >
                    Apply
                  </button>
                )}
              </div>
              {promoFeedback && (
                <p
                  className={`mt-1.5 text-xs ${
                    promoFeedback.ok ? 'text-emerald-700' : 'text-[#8B1E2B]'
                  }`}
                >
                  {promoFeedback.message}
                </p>
              )}
            </form>

            <div className="space-y-1.5 text-sm">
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
              <div className="flex justify-between border-t border-[#3A0E14]/10 pt-2 text-base font-bold text-[#3A0E14]">
                <span>Total</span>
                <span>₹{totals.total}</span>
              </div>
            </div>

            <Link
              to="/checkout"
              onClick={() => setIsCartOpen(false)}
              className="mt-4 flex w-full items-center justify-center rounded-full bg-[#8B1E2B] px-6 py-3 text-sm font-semibold text-[#FBF7F0] shadow-md transition hover:bg-[#3A0E14]"
            >
              Proceed to Checkout
            </Link>
          </div>
        )}
      </aside>
    </div>
  );
}
