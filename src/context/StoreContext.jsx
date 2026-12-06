import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { PRODUCTS } from '../data/products';
import {
  DEFAULT_PROMO_CODES,
  DEFAULT_SETTINGS,
  SEED_INQUIRIES,
  SEED_ORDERS,
  SEED_USERS,
} from '../data/seedData';

const StoreContext = createContext(null);

const STORAGE_KEYS = {
  cart: 'swad_hearth_cart_v1',
  wishlist: 'swad_hearth_wishlist_v1',
  promo: 'swad_hearth_promo_v1',
  lastOrder: 'swad_hearth_last_order_v1',
  products: 'swad_hearth_products_v1',
  orders: 'swad_hearth_orders_v1',
  promosList: 'swad_hearth_promos_v1',
  users: 'swad_hearth_users_v1',
  session: 'swad_hearth_session_v1',
  inquiries: 'swad_hearth_inquiries_v1',
  settings: 'swad_hearth_settings_v1',
};

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    if (value === null || value === undefined) {
      localStorage.removeItem(key);
    } else {
      localStorage.setItem(key, JSON.stringify(value));
    }
  } catch {
    // ignore quota errors
  }
}

export function StoreProvider({ children }) {
  const [products, setProducts] = useState(() =>
    readStorage(
      STORAGE_KEYS.products,
      PRODUCTS.map((p) => ({ ...p, inStock: p.inStock !== false }))
    )
  );
  const [orders, setOrders] = useState(() =>
    readStorage(STORAGE_KEYS.orders, SEED_ORDERS)
  );
  const [promoCodes, setPromoCodes] = useState(() => {
    const stored = readStorage(STORAGE_KEYS.promosList, DEFAULT_PROMO_CODES);
    return Array.isArray(stored) && stored.length > 0 ? stored : DEFAULT_PROMO_CODES;
  });
  const [users, setUsers] = useState(() => {
    const stored = readStorage(STORAGE_KEYS.users, []);
    if (!Array.isArray(stored) || stored.length === 0) return SEED_USERS;
    const merged = [...stored];
    for (const seed of SEED_USERS) {
      if (!merged.some((u) => u.email?.toLowerCase() === seed.email.toLowerCase())) {
        merged.push(seed);
      }
    }
    return merged;
  });
  const [sessionEmail, setSessionEmail] = useState(() =>
    readStorage(STORAGE_KEYS.session, null)
  );
  const [inquiries, setInquiries] = useState(() =>
    readStorage(STORAGE_KEYS.inquiries, SEED_INQUIRIES)
  );
  const [settings, setSettings] = useState(() =>
    readStorage(STORAGE_KEYS.settings, DEFAULT_SETTINGS)
  );

  const [cart, setCart] = useState(() => readStorage(STORAGE_KEYS.cart, []));
  const [wishlist, setWishlist] = useState(() => readStorage(STORAGE_KEYS.wishlist, []));
  const [promoCode, setPromoCode] = useState(() => readStorage(STORAGE_KEYS.promo, ''));
  const [lastOrder, setLastOrder] = useState(() => readStorage(STORAGE_KEYS.lastOrder, null));
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => writeStorage(STORAGE_KEYS.products, products), [products]);
  useEffect(() => writeStorage(STORAGE_KEYS.orders, orders), [orders]);
  useEffect(() => writeStorage(STORAGE_KEYS.promosList, promoCodes), [promoCodes]);
  useEffect(() => writeStorage(STORAGE_KEYS.users, users), [users]);
  useEffect(() => writeStorage(STORAGE_KEYS.session, sessionEmail), [sessionEmail]);
  useEffect(() => writeStorage(STORAGE_KEYS.inquiries, inquiries), [inquiries]);
  useEffect(() => writeStorage(STORAGE_KEYS.settings, settings), [settings]);
  useEffect(() => writeStorage(STORAGE_KEYS.cart, cart), [cart]);
  useEffect(() => writeStorage(STORAGE_KEYS.wishlist, wishlist), [wishlist]);
  useEffect(() => writeStorage(STORAGE_KEYS.promo, promoCode), [promoCode]);
  useEffect(() => writeStorage(STORAGE_KEYS.lastOrder, lastOrder), [lastOrder]);

  const currentUser = useMemo(() => {
    if (!sessionEmail) return null;
    return users.find((u) => u.email.toLowerCase() === sessionEmail.toLowerCase()) || null;
  }, [sessionEmail, users]);

  // --- Auth Actions ---
  const login = (email, password) => {
    const normalized = email.trim().toLowerCase();
    const found = users.find((u) => u.email.toLowerCase() === normalized);
    if (!found || found.password !== password) {
      return { ok: false, message: 'Invalid email or password.' };
    }
    setSessionEmail(found.email);
    return { ok: true, user: found };
  };

  const register = ({ name, email, password, phone = '' }) => {
    const normalized = email.trim().toLowerCase();
    if (users.some((u) => u.email.toLowerCase() === normalized)) {
      return { ok: false, message: 'An account with this email already exists.' };
    }
    const newUser = {
      id: `user-${Date.now()}`,
      name: name.trim(),
      email: normalized,
      password,
      role: 'customer',
      phone: phone.trim(),
      addresses: [],
    };
    setUsers((prev) => [...prev, newUser]);
    setSessionEmail(newUser.email);
    return { ok: true, user: newUser };
  };

  const logout = () => {
    setSessionEmail(null);
  };

  // --- Address Book Actions (for currentUser) ---
  const addAddress = (addr) => {
    if (!currentUser) return;
    const newAddr = {
      ...addr,
      id: `addr-${Date.now()}`,
      isDefault: currentUser.addresses.length === 0 || Boolean(addr.isDefault),
    };
    setUsers((prev) =>
      prev.map((u) => {
        if (u.id !== currentUser.id) return u;
        const base = newAddr.isDefault
          ? u.addresses.map((a) => ({ ...a, isDefault: false }))
          : u.addresses;
        return { ...u, addresses: [...base, newAddr] };
      })
    );
  };

  const deleteAddress = (addrId) => {
    if (!currentUser) return;
    setUsers((prev) =>
      prev.map((u) => {
        if (u.id !== currentUser.id) return u;
        const remaining = u.addresses.filter((a) => a.id !== addrId);
        if (remaining.length > 0 && !remaining.some((a) => a.isDefault)) {
          remaining[0] = { ...remaining[0], isDefault: true };
        }
        return { ...u, addresses: remaining };
      })
    );
  };

  const setDefaultAddress = (addrId) => {
    if (!currentUser) return;
    setUsers((prev) =>
      prev.map((u) => {
        if (u.id !== currentUser.id) return u;
        return {
          ...u,
          addresses: u.addresses.map((a) => ({
            ...a,
            isDefault: a.id === addrId,
          })),
        };
      })
    );
  };

  // --- Cart & Wishlist ---
  const addToCart = (product, variant, quantity = 1) => {
    if (product.inStock === false) return;
    const key = `${product.id}__${variant.weight}`;
    setCart((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          slug: product.slug,
          name: product.name,
          image: product.image,
          weight: variant.weight,
          price: variant.price,
          pieces: variant.pieces,
          quantity,
        },
      ];
    });
    setIsCartOpen(true);
  };

  const updateCartQuantity = (key, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (key) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const clearCart = () => setCart([]);

  const toggleWishlist = (productId) => {
    setWishlist((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const isWishlisted = (productId) => wishlist.includes(productId);

  // --- Promo Codes ---
  const activePromoObj = useMemo(() => {
    if (!promoCode) return null;
    return (
      promoCodes.find(
        (p) => p.code.toUpperCase() === promoCode.toUpperCase() && p.active
      ) || null
    );
  }, [promoCode, promoCodes]);

  const applyPromoCode = (codeInput) => {
    const normalized = codeInput.trim().toUpperCase();
    if (!normalized) {
      setPromoCode('');
      return { ok: false, message: 'Please enter a promo code.' };
    }
    const found = promoCodes.find((p) => p.code.toUpperCase() === normalized);
    if (!found) {
      return { ok: false, message: 'Invalid promo code. Try SWAD10.' };
    }
    if (!found.active) {
      return { ok: false, message: `Promo code ${found.code} is currently inactive.` };
    }
    setPromoCode(found.code);
    return {
      ok: true,
      message: `${found.code} applied — ${found.discountPercent}% off your order!`,
    };
  };

  const removePromoCode = () => setPromoCode('');

  const createPromoCode = ({ code, discountPercent, description }) => {
    const normalized = code.trim().toUpperCase();
    if (!normalized) return { ok: false, message: 'Code cannot be empty.' };
    if (promoCodes.some((p) => p.code.toUpperCase() === normalized)) {
      return { ok: false, message: 'Promo code already exists.' };
    }
    setPromoCodes((prev) => [
      {
        code: normalized,
        discountPercent: Number(discountPercent) || 10,
        active: true,
        description: description?.trim() || `${discountPercent}% off order`,
      },
      ...prev,
    ]);
    return { ok: true };
  };

  const togglePromoActive = (code) => {
    setPromoCodes((prev) =>
      prev.map((p) => (p.code === code ? { ...p, active: !p.active } : p))
    );
  };

  const totals = useMemo(() => {
    const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const hasPromo = Boolean(activePromoObj) && subtotal > 0;
    const discountPercent = hasPromo ? activePromoObj.discountPercent : 0;
    const discount = hasPromo ? Math.round((subtotal * discountPercent) / 100) : 0;
    const shipping =
      subtotal === 0
        ? 0
        : subtotal - discount >= (settings.freeShippingThreshold ?? 999)
          ? 0
          : (settings.shippingFee ?? 79);
    const total = Math.max(0, subtotal - discount + shipping);

    return {
      itemCount,
      subtotal,
      discount,
      discountPercent,
      shipping,
      total,
      hasPromo,
    };
  }, [cart, activePromoObj, settings]);

  // --- Orders ---
  const placeSimulatedOrder = (customerDetails) => {
    const orderNumber = `SH-${Math.floor(100000 + Math.random() * 900000)}`;
    const order = {
      orderNumber,
      userEmail: currentUser?.email || customerDetails.email?.toLowerCase() || 'guest',
      createdAt: new Date().toISOString(),
      customer: customerDetails,
      items: cart,
      totals,
      promoCode: totals.hasPromo ? promoCode : null,
      status: 'Confirmed',
    };
    setOrders((prev) => [order, ...prev]);
    setLastOrder(order);
    setCart([]);
    setPromoCode('');
    return order;
  };

  const updateOrderStatus = (orderNumber, status) => {
    setOrders((prev) =>
      prev.map((o) => (o.orderNumber === orderNumber ? { ...o, status } : o))
    );
  };

  // --- Admin Product CRUD ---
  const addProduct = (productData) => {
    const slugBase = productData.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
    const uniqueSlug = `${slugBase}-${Date.now().toString().slice(-4)}`;
    const newProduct = {
      ...productData,
      id: uniqueSlug,
      slug: uniqueSlug,
      rating: 4.9,
      reviewsCount: 1,
      inStock: productData.inStock !== false,
      gallery: [productData.image],
    };
    setProducts((prev) => [newProduct, ...prev]);
    return newProduct;
  };

  const updateProduct = (productId, updates) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === productId ? { ...p, ...updates } : p))
    );
  };

  const deleteProduct = (productId) => {
    setProducts((prev) => prev.filter((p) => p.id !== productId));
  };

  const toggleProductStock = (productId) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === productId ? { ...p, inStock: p.inStock === false } : p
      )
    );
  };

  // --- Inquiries & Settings ---
  const addInquiry = ({ name, email, topic, message }) => {
    const newInquiry = {
      id: `inq-${Date.now()}`,
      name: name.trim(),
      email: email.trim(),
      topic,
      message: message.trim(),
      createdAt: new Date().toISOString(),
      status: 'New',
    };
    setInquiries((prev) => [newInquiry, ...prev]);
    return newInquiry;
  };

  const updateInquiryStatus = (id, status) => {
    setInquiries((prev) =>
      prev.map((inq) => (inq.id === id ? { ...inq, status } : inq))
    );
  };

  const updateSettings = (updates) => {
    setSettings((prev) => ({ ...prev, ...updates }));
  };

  const resetDemoData = () => {
    setProducts(PRODUCTS.map((p) => ({ ...p, inStock: p.inStock !== false })));
    setOrders(SEED_ORDERS);
    setPromoCodes(DEFAULT_PROMO_CODES);
    setInquiries(SEED_INQUIRIES);
    setSettings(DEFAULT_SETTINGS);
    setUsers(SEED_USERS);
  };

  const value = {
    products,
    orders,
    promoCodes,
    users,
    inquiries,
    settings,
    currentUser,
    cart,
    wishlist,
    promoCode,
    lastOrder,
    isCartOpen,
    setIsCartOpen,
    login,
    register,
    logout,
    addAddress,
    deleteAddress,
    setDefaultAddress,
    addToCart,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    toggleWishlist,
    isWishlisted,
    applyPromoCode,
    removePromoCode,
    createPromoCode,
    togglePromoActive,
    totals,
    placeSimulatedOrder,
    updateOrderStatus,
    addProduct,
    updateProduct,
    deleteProduct,
    toggleProductStock,
    addInquiry,
    updateInquiryStatus,
    updateSettings,
    resetDemoData,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used within StoreProvider');
  return ctx;
}
