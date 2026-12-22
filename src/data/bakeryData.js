export const BRAND = {
  name: 'The Cookie House',
  tagline: 'Real Taste, Real Happiness',
  message: 'Homemade with Love',
  phoneDisplay: '6309257897',
  whatsappNumber: '916309257897',
  whatsappBaseUrl: 'https://wa.me/916309257897',
  instagramHandle: '@cookie.6house',
  instagramUrl: 'https://www.instagram.com/cookie.6house/',
  hoursNote: 'Freshly baked to order · Daily 10:00 AM – 8:00 PM (Hours can be updated)',
};

export const IMAGES = {
  heroStack: '/src/assets/images/hero_cookies_stack_1797940338616.jpg',
  wheatCookies: '/src/assets/images/choco_chip_wheat_cookies_1797940338908.jpg',
  fudgyBrownies: '/src/assets/images/fudgy_double_brownies_1797940341239.jpg',
  walnutAlmondBrownies: '/src/assets/images/walnut_almond_brownies_1797940339249.jpg',
  cupcakes: '/src/assets/images/homemade_cupcakes_1797940340003.jpg',
  chocolates: '/src/assets/images/artisan_chocolates_baking_1797940341371.jpg',
};

export const PRODUCTS = [
  // Cookies
  {
    id: 'choco-chip-cookies',
    name: 'Choco Chip Cookies',
    category: 'Cookies',
    description:
      'Golden-edged, soft-centered homemade cookies loaded generously with dark chocolate chips.',
    image: IMAGES.heroStack,
    imagePosition: 'object-[36%_50%]',
    note: 'House Favorite',
    variants: [{ id: '200g', label: '200g', price: 150 }],
  },
  {
    id: 'wheat-cookies',
    name: 'Wheat Cookies',
    category: 'Cookies',
    description:
      'Wholesome, lightly sweetened whole wheat cookies baked crisp for comforting tea-time snacking.',
    image: IMAGES.wheatCookies,
    imagePosition: 'object-[82%_58%]',
    note: 'Whole Wheat',
    variants: [{ id: '200g', label: '200g', price: 140 }],
  },
  {
    id: 'choco-chip-wheat-cookies',
    name: 'Choco Chip Wheat Cookies',
    category: 'Cookies',
    description:
      'Nutty whole wheat dough studded with rich chocolate chips for a balanced everyday treat.',
    image: IMAGES.wheatCookies,
    imagePosition: 'object-[22%_58%]',
    variants: [{ id: '200g', label: '200g', price: 140 }],
  },

  // Brownies
  {
    id: 'fudgy-brownies',
    name: 'Fudgy Brownies',
    category: 'Brownies',
    description:
      'Classic rich cocoa brownies with a delicate crackly top and a dense, melt-in-your-mouth center.',
    image: IMAGES.fudgyBrownies,
    imagePosition: 'object-[46%_48%]',
    note: 'Signature Bake',
    featuredBrownie: true,
    variants: [
      { id: '250g', label: '250g', price: 229 },
      { id: '500g', label: '500g', price: 450 },
      { id: '1kg', label: '1kg', price: 900 },
    ],
  },
  {
    id: 'walnut-brownies',
    name: 'Walnut Brownies',
    category: 'Brownies',
    description:
      'Velvety dark chocolate brownies layered with roasted, crunchy walnut halves in every square.',
    image: IMAGES.walnutAlmondBrownies,
    imagePosition: 'object-[54%_60%]',
    featuredBrownie: true,
    variants: [
      { id: '250g', label: '250g', price: 249 },
      { id: '500g', label: '500g', price: 499 },
      { id: '1kg', label: '1kg', price: 999 },
    ],
  },
  {
    id: 'double-chocolate-brownies',
    name: 'Double Chocolate Brownies',
    category: 'Brownies',
    description:
      'An extra-indulgent bake blending deep cocoa batter with pockets of melted chocolate chunks.',
    image: IMAGES.heroStack,
    imagePosition: 'object-[78%_72%]',
    note: 'Extra Rich',
    featuredBrownie: true,
    variants: [
      { id: '250g', label: '250g', price: 310 },
      { id: '500g', label: '500g', price: 620 },
      { id: '1kg', label: '1kg', price: 1250 },
    ],
  },
  {
    id: 'almond-brownies',
    name: 'Almond Brownies',
    category: 'Brownies',
    description:
      'Fudgy cocoa brownies topped with toasted almond flakes and a gentle chocolate drizzle.',
    image: IMAGES.walnutAlmondBrownies,
    imagePosition: 'object-[82%_40%]',
    featuredBrownie: true,
    variants: [
      { id: '250g', label: '250g', price: 249 },
      { id: '500g', label: '500g', price: 490 },
      { id: '1kg', label: '1kg', price: 999 },
    ],
  },

  // Cup Cakes
  {
    id: 'eggless-cup-cake',
    name: 'Eggless Cup Cake',
    category: 'Cup Cakes',
    description:
      'Soft, fluffy, bakery-style eggless cupcakes topped with smooth swirled frosting.',
    image: IMAGES.cupcakes,
    imagePosition: 'object-[32%_55%]',
    note: 'Eggless',
    variants: [{ id: '1pc', label: 'Per piece', price: 15 }],
  },
  {
    id: 'egg-cup-cake',
    name: 'Egg Cup Cake',
    category: 'Cup Cakes',
    description:
      'Light, tender classic sponge cupcakes baked fresh in rustic liners with rich cocoa notes.',
    image: IMAGES.cupcakes,
    imagePosition: 'object-[70%_52%]',
    variants: [{ id: '1pc', label: 'Per piece', price: 14 }],
  },

  // Chocolates
  {
    id: 'homemade-chocolate',
    name: 'Chocolate',
    category: 'Chocolates',
    description:
      'Smooth, handcrafted homemade dark chocolate bars wrapped neatly for gifting or sweet cravings.',
    image: IMAGES.chocolates,
    imagePosition: 'object-[46%_56%]',
    note: 'Handcrafted',
    variants: [{ id: '100g', label: '100g', price: 99 }],
  },
];

export const CATEGORIES = [
  'All',
  'Cookies',
  'Brownies',
  'Cup Cakes',
  'Chocolates',
];

export const GALLERY_ITEMS = [
  {
    id: 'gal-1',
    title: 'Rustic Cookie Stack',
    caption: 'Warm choco chip cookies tied in kraft parchment for gifting.',
    image: IMAGES.heroStack,
    imagePosition: 'object-center',
    span: 'wide',
  },
  {
    id: 'gal-2',
    title: 'Fudgy Brownie Layers',
    caption: 'Crackly tops giving way to rich, molten cocoa centers.',
    image: IMAGES.fudgyBrownies,
    imagePosition: 'object-center',
  },
  {
    id: 'gal-3',
    title: 'Walnut & Almond Brownies',
    caption: 'Toasted nuts paired with glossy dark chocolate drizzle.',
    image: IMAGES.walnutAlmondBrownies,
    imagePosition: 'object-center',
  },
  {
    id: 'gal-4',
    title: 'Whole Wheat & Choco Chip Cookies',
    caption: 'Freshly cooled batches on parchment straight from the oven.',
    image: IMAGES.wheatCookies,
    imagePosition: 'object-center',
  },
  {
    id: 'gal-5',
    title: 'Swirled Homemade Cupcakes',
    caption: 'Fluffy eggless and classic cupcakes in kraft liners.',
    image: IMAGES.cupcakes,
    imagePosition: 'object-center',
  },
  {
    id: 'gal-6',
    title: 'Homemade Chocolates & Gift Boxes',
    caption: 'Glossy crafted chocolate bars and twine-tied bakery boxes.',
    image: IMAGES.chocolates,
    imagePosition: 'object-center',
    span: 'wide',
  },
];

export function formatRupees(amount) {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function buildSingleOrderWhatsAppUrl(
  productName,
  variantLabel,
  price,
  quantity
) {
  const total = price * quantity;
  const message = [
    `Hello ${BRAND.name}! 🍪`,
    `I would like to place an order:`,
    ``,
    `• Item: ${productName} (${variantLabel})`,
    `• Quantity: ${quantity}`,
    `• Unit Price: ${formatRupees(price)}`,
    `• Total Amount: ${formatRupees(total)}`,
    ``,
    `Please confirm availability and delivery/pickup details. Thank you!`,
  ].join('\n');
  return `${BRAND.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

export function buildCartWhatsAppUrl(items) {
  if (items.length === 0) {
    return `${BRAND.whatsappBaseUrl}?text=${encodeURIComponent(
      `Hello ${BRAND.name}! I would like to inquire about your freshly baked cookies, brownies, cupcakes, and chocolates.`
    )}`;
  }

  const lines = items.map(
    (item, idx) =>
      `${idx + 1}. ${item.productName} (${item.variantLabel}) × ${item.quantity} — ${formatRupees(
        item.unitPrice * item.quantity
      )}`
  );

  const subtotal = items.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );

  const message = [
    `Hello ${BRAND.name}! 🍪`,
    `I would like to place the following order:`,
    ``,
    ...lines,
    ``,
    `Estimated Total: ${formatRupees(subtotal)}`,
    ``,
    `Please confirm availability and pickup/delivery time. Thank you!`,
  ].join('\n');

  return `${BRAND.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

export function buildGeneralWhatsAppUrl(customMessage) {
  const msg =
    customMessage ??
    `Hello ${BRAND.name}! I would like to place an order from your homemade bakery menu.`;
  return `${BRAND.whatsappBaseUrl}?text=${encodeURIComponent(msg)}`;
}
