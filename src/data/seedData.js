export const ORDER_STATUSES = [
  'Confirmed',
  'Preparing',
  'Shipped',
  'Delivered',
  'Cancelled',
];

export const DEFAULT_SETTINGS = {
  announcementText:
    'Festive Small-Batch Dispatch · Use code SWAD10 for 10% off · Free shipping over ₹999',
  freeShippingThreshold: 999,
  shippingFee: 79,
  kitchenStatus: 'Accepting Fresh Batch Orders',
};

export const SEED_INQUIRIES = [
  {
    id: 'inq-101',
    name: 'Rohan Malhotra',
    email: 'rohan.m@example.com',
    topic: 'Festive Gifting & Bulk Orders',
    message:
      'Looking for 40 custom-ribbon Royal Thekua & Gujiya boxes for our Diwali team gifting.',
    createdAt: '2026-12-01T11:20:00.000Z',
    status: 'New',
  },
  {
    id: 'inq-102',
    name: 'Neha Singhania',
    email: 'neha.s@example.com',
    topic: 'Product & Ingredient Question',
    message: 'Do you use 100% pure A2 cow ghee in the Suji Coconut Thekua as well?',
    createdAt: '2026-12-02T16:45:00.000Z',
    status: 'Replied',
  },
];

export const DEFAULT_PROMO_CODES = [
  {
    code: 'SWAD10',
    discountPercent: 10,
    active: true,
    description: 'Welcome 10% off on all small-batch sweets',
  },
  {
    code: 'FESTIVE15',
    discountPercent: 15,
    active: false,
    description: 'Seasonal 15% festive celebration offer',
  },
];

export const SEED_USERS = [
  {
    id: 'user-customer-1',
    name: 'Ananya Verma',
    email: 'customer@swadandhearth.example',
    password: 'demo123',
    role: 'customer',
    phone: '+91 90000 00001',
    addresses: [
      {
        id: 'addr-1',
        label: 'Home',
        fullName: 'Ananya Verma',
        phone: '+91 90000 00001',
        address: 'House 00, Example Courtyard, Sector 0',
        city: 'Patna',
        pincode: '000000',
        isDefault: true,
      },
      {
        id: 'addr-2',
        label: 'Family Home',
        fullName: 'Rajesh Verma',
        phone: '+91 90000 00002',
        address: 'Plot 00, Sample Enclave, Block A',
        city: 'Varanasi',
        pincode: '000000',
        isDefault: false,
      },
    ],
  },
  {
    id: 'user-admin-1',
    name: 'Meera Kapoor (Kitchen Lead)',
    email: 'admin@swadandhearth.example',
    password: 'admin123',
    role: 'admin',
    phone: '+91 90000 00000',
    addresses: [],
  },
];

export const SEED_ORDERS = [
  {
    orderNumber: 'SH-482910',
    userEmail: 'customer@swadandhearth.example',
    createdAt: '2026-11-28T10:30:00.000Z',
    status: 'Delivered',
    promoCode: 'SWAD10',
    customer: {
      fullName: 'Ananya Verma',
      phone: '+91 90000 00001',
      email: 'customer@swadandhearth.example',
      address: 'House 00, Example Courtyard, Sector 0',
      city: 'Patna',
      pincode: '000000',
      notes: 'Leave at reception desk',
    },
    items: [
      {
        key: 'shahi-atta-jaggery-thekua__500g',
        productId: 'shahi-atta-jaggery-thekua',
        slug: 'shahi-atta-jaggery-thekua',
        name: 'Shahi Atta & Jaggery Thekua',
        image: '/images/thekua/atta-thekua.jpg',
        weight: '500g',
        price: 549,
        pieces: '18–20 pieces',
        quantity: 2,
      },
    ],
    totals: {
      itemCount: 2,
      subtotal: 1098,
      discount: 110,
      shipping: 0,
      total: 988,
      hasPromo: true,
    },
  },
  {
    orderNumber: 'SH-519304',
    userEmail: 'customer@swadandhearth.example',
    createdAt: '2026-12-03T15:15:00.000Z',
    status: 'Preparing',
    promoCode: null,
    customer: {
      fullName: 'Ananya Verma',
      phone: '+91 90000 00001',
      email: 'customer@swadandhearth.example',
      address: 'House 00, Example Courtyard, Sector 0',
      city: 'Patna',
      pincode: '000000',
      notes: 'Festive ribbon wrap',
    },
    items: [
      {
        key: 'royal-thekua-gujiya-combo__1kg Duo (500g + 500g)',
        productId: 'royal-thekua-gujiya-combo',
        slug: 'royal-thekua-gujiya-combo',
        name: 'Royal Thekua & Gujiya Celebration Box',
        image: '/images/thekua/thekua-gujiya-combo.jpg',
        weight: '1kg Duo (500g + 500g)',
        price: 1179,
        pieces: '30–34 pieces',
        quantity: 1,
      },
    ],
    totals: {
      itemCount: 1,
      subtotal: 1179,
      discount: 0,
      shipping: 0,
      total: 1179,
      hasPromo: false,
    },
  },
];
