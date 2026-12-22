import type { OrderRecord, Product } from '../types/store';

export const IMAGES = {
  zyvenOne: '/src/assets/images/zyven_one_hero_1797953526345.jpg',
  zyvenPro: '/src/assets/images/zyven_pro_studio_1797953525154.jpg',
  zyvenAir: '/src/assets/images/zyven_air_silver_1797953527318.jpg',
  zyvenStudio: '/src/assets/images/zyven_studio_open_1797953527597.jpg',
  zyvenMidnight: '/src/assets/images/zyven_midnight_blue_1797953526281.jpg',
  lifestyle: '/src/assets/images/zyven_editorial_lifestyle_1797953526327.jpg',
} as const;

export const PRODUCTS: Product[] = [
  {
    id: 'zyven-one',
    name: 'ZYVEN ONE',
    shortName: 'ZYVEN ONE',
    sku: 'ZYV-01',
    category: 'anc',
    kicker: 'Flagship ANC',
    tag: 'Bestseller',
    price: 349,
    rating: 4.9,
    reviewCount: 1420,
    description:
      '40mm titanium drivers, -48dB adaptive ANC, and 50-hour battery life in anodized aluminum.',
    longDescription:
      'Precision 40mm titanium-coated drivers, -48dB adaptive hybrid ANC, and 50-hour battery life wrapped in CNC-machined aluminum and lambskin memory foam.',
    image: IMAGES.zyvenOne,
    finishes: [
      { name: 'Graphite', swatchClass: 'bg-finish-obsidian', image: IMAGES.zyvenOne },
      { name: 'Silver', swatchClass: 'bg-finish-silver', image: IMAGES.zyvenAir },
      { name: 'Electric Blue', swatchClass: 'bg-finish-electric', image: IMAGES.zyvenMidnight },
    ],
    editions: [
      {
        id: 'standard',
        name: 'Standard Edition',
        subtitle: 'Headphones + USB-C & 3.5mm braided cables',
        price: 349,
      },
      {
        id: 'studio-bundle',
        name: 'Studio Bundle',
        subtitle: 'Includes Hard-Shell Travel Case + Flight Adapter',
        price: 389,
      },
    ],
    specs: [
      { label: 'Acoustic Drivers', value: '40mm Titanium-Coated Dynamic (10Hz – 40kHz)' },
      { label: 'Noise Cancellation', value: '-48dB Hybrid Adaptive · 8 Beamforming Mics' },
      { label: 'Battery & Rapid Charge', value: '50 Hours ANC On · 10 Min = 6 Hours' },
      { label: 'Wireless & Wired Audio', value: 'Bluetooth 5.4 (LDAC) · 24-bit/192kHz USB-C DAC' },
    ],
    inBox: [
      { item: 'ZYVEN ONE Wireless Headphones', qty: 1 },
      { item: 'Braided USB-C Lossless Audio Cable (1.5m)', qty: 1 },
      { item: 'Analog 3.5mm Studio Cable & 2-Year Care Card', qty: 1 },
    ],
    reviews: [
      {
        author: 'Daniel Park',
        role: 'Mastering Engineer, Seattle',
        title: 'Studio clarity on long flights',
        body: 'Cabin drone disappears completely. Battery lasted an entire London–Tokyo round trip with room to spare.',
        rating: 5,
      },
      {
        author: 'Maya Lindholm',
        role: 'Product Designer, Copenhagen',
        title: 'Zero clamping fatigue',
        body: 'I wear glasses ten hours a day and these are the first over-ears that never press behind my ears.',
        rating: 5,
      },
    ],
    gallery: [
      { label: 'Front', image: IMAGES.zyvenOne },
      { label: 'Obsidian', image: IMAGES.zyvenStudio },
      { label: 'Silver', image: IMAGES.zyvenAir },
      { label: 'Acoustic Architecture', kind: 'exploded' },
    ],
  },
  {
    id: 'zyven-pro',
    name: 'ZYVEN PRO',
    shortName: 'ZYVEN PRO',
    sku: 'ZYV-PRO',
    category: 'studio',
    kicker: 'Studio Reference',
    tag: 'Studio Reference',
    price: 449,
    rating: 5.0,
    reviewCount: 680,
    description:
      'Planar-magnetic transducers with dual S2 silicon DSP and 24-bit/192kHz lossless USB-C mastering DAC.',
    longDescription:
      'Built for mastering rooms and discerning audiophiles. Custom 50mm planar-magnetic diaphragms eliminate harmonic distortion across the full audible spectrum.',
    image: IMAGES.zyvenPro,
    finishes: [
      { name: 'Titanium', swatchClass: 'bg-finish-titanium', image: IMAGES.zyvenPro },
      { name: 'Graphite', swatchClass: 'bg-finish-obsidian', image: IMAGES.zyvenStudio },
      { name: 'Electric Blue', swatchClass: 'bg-finish-electric', image: IMAGES.zyvenMidnight },
    ],
    editions: [
      {
        id: 'standard',
        name: 'Reference Edition',
        subtitle: 'Headphones + Balanced XLR & Lossless USB-C cables',
        price: 449,
      },
      {
        id: 'mastering-bundle',
        name: 'Mastering Bundle',
        subtitle: 'Includes Aluminum Flight Case + Replacement Pads',
        price: 499,
      },
    ],
    specs: [
      { label: 'Acoustic Drivers', value: '50mm Planar-Magnetic (5Hz – 48kHz)' },
      { label: 'Noise Cancellation', value: '-50dB Dual-DSP Adaptive Cancellation' },
      { label: 'Battery & Wired Audio', value: '42 Hours Wireless · Lossless USB-C DAC' },
      { label: 'Weight & Chassis', value: '315 g · Bead-Blasted Titanium Yoke' },
    ],
    inBox: [
      { item: 'ZYVEN PRO Planar-Magnetic Headphones', qty: 1 },
      { item: 'Balanced Dual-Pin Braided Studio Cable (2.0m)', qty: 1 },
      { item: 'Lossless USB-C DAC Cable & Calibration Sheet', qty: 1 },
    ],
    reviews: [
      {
        author: 'Tomasz Kowalski',
        role: 'Film Composer, Warsaw',
        title: 'Reference-grade transient response',
        body: 'Sub-bass stays tight without masking vocal midrange. Replaced two wired studio pairs on my desk.',
        rating: 5,
      },
      {
        author: 'Nadia Benali',
        role: 'Mix Engineer, Lyon',
        title: 'Zero fatigue after eight hours',
        body: 'The planar resolution rivals open-back rigs while still giving me total silence on location.',
        rating: 5,
      },
    ],
    gallery: [
      { label: 'Titanium', image: IMAGES.zyvenPro },
      { label: 'Open Mesh', image: IMAGES.zyvenStudio },
      { label: 'Flagship', image: IMAGES.zyvenOne },
      { label: 'Acoustic Architecture', kind: 'exploded' },
    ],
  },
  {
    id: 'zyven-air',
    name: 'ZYVEN AIR',
    shortName: 'ZYVEN AIR',
    sku: 'ZYV-AIR',
    category: 'anc',
    kicker: 'Ultralight ANC',
    tag: 'Ultralight 210g',
    price: 279,
    rating: 4.8,
    reviewCount: 915,
    description:
      'Featherweight 210g travel architecture with breathable acoustic knit and 40-hour ANC endurance.',
    longDescription:
      'Engineered to vanish on your head. Anodized silver geometry paired with breathable acoustic weave cushions keeps you cool across long commutes and flights.',
    image: IMAGES.zyvenAir,
    finishes: [
      { name: 'Silver', swatchClass: 'bg-finish-silver', image: IMAGES.zyvenAir },
      { name: 'Electric Blue', swatchClass: 'bg-finish-electric', image: IMAGES.zyvenMidnight },
      { name: 'Graphite', swatchClass: 'bg-finish-obsidian', image: IMAGES.zyvenOne },
    ],
    editions: [
      {
        id: 'standard',
        name: 'Standard Edition',
        subtitle: 'Headphones + Soft Knit Travel Pouch + USB-C Cable',
        price: 279,
      },
      {
        id: 'commuter-bundle',
        name: 'Commuter Bundle',
        subtitle: 'Includes Compact Hard Case + Extra Knit Cushions',
        price: 315,
      },
    ],
    specs: [
      { label: 'Acoustic Drivers', value: '38mm Neodymium Dynamic (15Hz – 35kHz)' },
      { label: 'Noise Cancellation', value: '-42dB Hybrid ANC + Transparency Mode' },
      { label: 'Battery & Rapid Charge', value: '40 Hours ANC On · 10 Min = 5 Hours' },
      { label: 'Weight & Materials', value: '210 g · Frosted Aluminum + Acoustic Knit' },
    ],
    inBox: [
      { item: 'ZYVEN AIR Ultralight Headphones', qty: 1 },
      { item: 'Braided USB-C Charging & Audio Cable', qty: 1 },
      { item: 'Soft Knit Travel Pouch', qty: 1 },
    ],
    reviews: [
      {
        author: 'Rachel Chen',
        role: 'Software Architect, Toronto',
        title: 'Lightest over-ears I have owned',
        body: 'Breathable knit cushions never trap heat during afternoon walks or back-to-back calls.',
        rating: 5,
      },
      {
        author: 'Jonas Weber',
        role: 'Photographer, Zurich',
        title: 'Effortless daily carry',
        body: 'Folds flat into my camera sling and still sounds remarkably wide for 210 grams.',
        rating: 5,
      },
    ],
    gallery: [
      { label: 'Silver', image: IMAGES.zyvenAir },
      { label: 'Midnight', image: IMAGES.zyvenMidnight },
      { label: 'Front', image: IMAGES.zyvenOne },
      { label: 'Acoustic Architecture', kind: 'exploded' },
    ],
  },
  {
    id: 'zyven-studio',
    name: 'ZYVEN STUDIO',
    shortName: 'ZYVEN STUDIO',
    sku: 'ZYV-STD',
    category: 'studio',
    kicker: 'Open-Back Reference',
    tag: 'Open-Back',
    price: 399,
    rating: 4.9,
    reviewCount: 410,
    description:
      'Open-back acoustic mesh with 50mm beryllium drivers and braided 6.35mm + XLR studio cables.',
    longDescription:
      'Designed strictly for quiet listening rooms and tracking consoles. Precision micro-perforated acoustic mesh yields a wide, effortless stereo soundstage.',
    image: IMAGES.zyvenStudio,
    finishes: [{ name: 'Obsidian', swatchClass: 'bg-finish-obsidian', image: IMAGES.zyvenStudio }],
    editions: [
      {
        id: 'standard',
        name: 'Studio Edition',
        subtitle: 'Open-Back Headphones + 6.35mm & XLR Studio Cables',
        price: 399,
      },
      {
        id: 'desk-bundle',
        name: 'Desk Reference Bundle',
        subtitle: 'Includes ZYVEN DOCK PRO Charging Stand',
        price: 469,
      },
    ],
    specs: [
      { label: 'Acoustic Design', value: 'Open-Back Micro-Perforated Aluminum Mesh' },
      { label: 'Acoustic Drivers', value: '50mm Beryllium-Coated Dynamic' },
      { label: 'Impedance', value: '120 Ω Reference Studio Load' },
      { label: 'Cables Included', value: 'Braided 6.35mm TRS + Balanced XLR' },
    ],
    inBox: [
      { item: 'ZYVEN STUDIO Open-Back Headphones', qty: 1 },
      { item: 'Braided 6.35mm TRS Cable (3.0m)', qty: 1 },
      { item: 'Balanced 4-Pin XLR Studio Cable (3.0m)', qty: 1 },
    ],
    reviews: [
      {
        author: 'Henrik Solberg',
        role: 'Mastering Engineer, Oslo',
        title: 'Airy, natural stereo image',
        body: 'Separation on orchestral stems is remarkable. Built like an heirloom instrument.',
        rating: 5,
      },
    ],
    gallery: [
      { label: 'Obsidian', image: IMAGES.zyvenStudio },
      { label: 'Planar Sibling', image: IMAGES.zyvenPro },
      { label: 'Front', image: IMAGES.zyvenOne },
      { label: 'Acoustic Architecture', kind: 'exploded' },
    ],
  },
  {
    id: 'zyven-midnight',
    name: 'ZYVEN MIDNIGHT',
    shortName: 'ZYVEN MIDNIGHT',
    sku: 'ZYV-MDN',
    category: 'anc',
    kicker: 'Limited Edition',
    tag: 'Limited Drop',
    price: 369,
    rating: 5.0,
    reviewCount: 290,
    description:
      'Deep cobalt-anodized edition of ZYVEN ONE with Alcantara headband trim and serialized badge.',
    longDescription:
      'A serialized collector run finished in deep anodized midnight cobalt aluminum with soft Alcantara headband trim and all flagship ZYVEN ONE acoustics.',
    image: IMAGES.zyvenMidnight,
    finishes: [
      { name: 'Electric Blue', swatchClass: 'bg-finish-electric', image: IMAGES.zyvenMidnight },
    ],
    editions: [
      {
        id: 'standard',
        name: 'Serialized Edition',
        subtitle: 'Collector Box + Numbered Card + Braided Cables',
        price: 369,
      },
      {
        id: 'collector-bundle',
        name: 'Collector Bundle',
        subtitle: 'Includes Travel Case + Flight Adapter',
        price: 409,
      },
    ],
    specs: [
      { label: 'Finish', value: 'Deep Cobalt-Anodized Aluminum + Alcantara' },
      { label: 'Acoustic Drivers', value: '40mm Titanium-Coated Dynamic (10Hz – 40kHz)' },
      { label: 'Noise Cancellation', value: '-48dB Hybrid Adaptive · 8 Mics' },
      { label: 'Battery Life', value: '50 Hours ANC On · 10 Min = 6 Hours' },
    ],
    inBox: [
      { item: 'ZYVEN MIDNIGHT Serialized Headphones', qty: 1 },
      { item: 'Braided Cobalt USB-C & 3.5mm Cables', qty: 1 },
      { item: 'Numbered Certificate of Authenticity', qty: 1 },
    ],
    reviews: [
      {
        author: 'Sofia Morales',
        role: 'Creative Director, Madrid',
        title: 'The cobalt finish is extraordinary',
        body: 'Subtle in dim studio light and unmistakably metallic under daylight. Instant favorite.',
        rating: 5,
      },
    ],
    gallery: [
      { label: 'Cobalt', image: IMAGES.zyvenMidnight },
      { label: 'Graphite', image: IMAGES.zyvenOne },
      { label: 'Silver', image: IMAGES.zyvenAir },
      { label: 'Acoustic Architecture', kind: 'exploded' },
    ],
  },
  {
    id: 'zyven-dock-pro',
    name: 'ZYVEN DOCK PRO',
    shortName: 'ZYVEN DOCK PRO',
    sku: 'ZYV-DCK',
    category: 'accessories',
    kicker: 'Studio Accessory',
    tag: 'Accessory',
    price: 89,
    rating: 4.9,
    reviewCount: 340,
    description:
      'Weighted CNC aluminum desk stand with magnetic USB-C rapid charge pogo pins for all ZYVEN models.',
    longDescription:
      'Machined from a single billet of anodized aluminum with a weighted silicone base and magnetic pogo-pin dock that keeps your headphones topped off between sessions.',
    image: '',
    isCustomDock: true,
    finishes: [
      { name: 'Silver', swatchClass: 'bg-finish-silver' },
      { name: 'Graphite', swatchClass: 'bg-finish-obsidian' },
    ],
    editions: [
      {
        id: 'standard',
        name: 'Single Dock',
        subtitle: 'CNC Stand + 1.8m Braided USB-C Power Cable',
        price: 89,
      },
      {
        id: 'studio-pair',
        name: 'Dock + Extra Cable Kit',
        subtitle: 'Adds 2.0m Lossless USB-C Audio Cable',
        price: 115,
      },
    ],
    specs: [
      { label: 'Construction', value: 'Single-Billet CNC Anodized Aluminum' },
      { label: 'Charging Interface', value: 'Magnetic USB-C Pogo Pins (15W Fast Charge)' },
      { label: 'Compatibility', value: 'ZYVEN ONE, PRO, AIR, STUDIO & MIDNIGHT' },
      { label: 'Weight', value: '640 g · Non-Slip Micro-Suction Base' },
    ],
    inBox: [
      { item: 'ZYVEN DOCK PRO Charging Stand', qty: 1 },
      { item: 'Braided USB-C Power Cable (1.8m)', qty: 1 },
    ],
    reviews: [
      {
        author: 'Liam O’Connor',
        role: 'Sound Designer, Dublin',
        title: 'Solid as studio hardware',
        body: 'Zero wobble when lifting my ZYVEN PRO off the desk. Magnets align cleanly every time.',
        rating: 5,
      },
    ],
    gallery: [
      { label: 'Stand', kind: 'dock' },
      { label: 'Acoustic Architecture', kind: 'exploded' },
    ],
  },
];

export const COMPARISON_ROWS = [
  {
    spec: 'Acoustic Driver',
    one: '40mm Titanium Dome',
    pro: '50mm Planar-Magnetic',
    air: '38mm Neodymium',
  },
  {
    spec: 'Noise Cancellation',
    one: '-48 dB Adaptive',
    pro: '-50 dB Dual-DSP',
    air: '-42 dB Hybrid',
    highlight: 'one-pro' as const,
  },
  {
    spec: 'Battery Life',
    one: '50 Hours',
    pro: '42 Hours + Lossless USB-C',
    air: '40 Hours',
  },
  {
    spec: 'Weight',
    one: '285 g',
    pro: '315 g',
    air: '210 g',
    highlight: 'air' as const,
  },
];

export const FAQ_ITEMS = [
  {
    q: 'How does the 30-day studio trial work?',
    a: 'Try any ZYVEN headphone in your own studio or on the road for 30 days. Request a free prepaid DHL return label in the Warranty & Return tab for a 100% refund.',
  },
  {
    q: 'Do ZYVEN headphones support lossless USB-C audio?',
    a: 'Yes. Both ZYVEN ONE and ZYVEN PRO feature a built-in 24-bit/192kHz DAC for uncompressed digital audio over the included braided USB-C cable.',
  },
  {
    q: 'Are the magnetic ear cushions replaceable?',
    a: 'Yes, all ZYVEN ear cushions attach magnetically and can be swapped in seconds without tools so your headphones stay fresh for years.',
  },
  {
    q: 'What does the 2-year ZYVEN Care warranty cover?',
    a: 'Every order includes 2-year coverage for acoustic driver calibration, hinges, battery capacity degradation, and electronic components with priority express swap.',
  },
];

export const DEFAULT_ORDER: OrderRecord = {
  id: 'ZYV-84920',
  customerName: 'Alex Rivera',
  email: 'alex.rivera@example.com',
  address: '420 Mercer Studio Way',
  city: 'Seattle',
  country: 'United States',
  postalCode: '98109',
  items: [
    {
      key: 'zyven-one-Graphite-Standard Edition',
      productId: 'zyven-one',
      name: 'ZYVEN ONE',
      price: 349,
      image: IMAGES.zyvenOne,
      finish: 'Graphite',
      edition: 'Standard Edition',
      qty: 1,
    },
  ],
  subtotal: 349,
  discount: 0,
  shipping: 0,
  total: 349,
  createdAt: 'Dec 21, 2026',
  status: 'In Transit',
  eta: 'Est. Tomorrow 14:00',
  steps: [
    { title: '1. Confirmed', detail: 'Dec 21 · 09:14', completed: true },
    { title: '2. Studio QC', detail: 'Dec 21 · 16:40', completed: true },
    { title: '3. Air Transit', detail: 'Active Now', completed: true, active: true },
    { title: '4. Delivered', detail: 'Pending', completed: false },
  ],
};
