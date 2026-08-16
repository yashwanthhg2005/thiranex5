import { Product } from './types';

export const products: Product[] = [
  // ELECTRONICS (4 items)
  {
    id: 'el-1',
    name: 'AuraSound ANC Headphones',
    category: 'Electronics',
    description: 'Immerse yourself in pure acoustic bliss. Features hybrid active noise cancellation, custom-engineered 40mm dynamic drivers, and an industry-leading 45 hours of playback time. Designed with plush memory foam earcups for all-day comfort.',
    price: 299,
    originalPrice: 349,
    rating: 4.8,
    reviews: [
      { id: 'r1-1', author: 'Sophia V.', rating: 5, date: '2026-07-12', comment: 'The soundstage is incredible and the active noise cancellation blocks out my busy office completely.' },
      { id: 'r1-2', author: 'Marcus K.', rating: 4, date: '2026-08-01', comment: 'Super comfortable for long flights. Bass is deep but clean.' }
    ],
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80',
    colors: ['#1c1c1c', '#e2e8f0', '#c7d2fe'],
    inStock: true,
    featured: true,
    features: [
      'Hybrid Active Noise Cancellation (ANC)',
      'High-Resolution Audio certified',
      '45-Hour Battery Life with Fast Charging',
      'Multipoint Bluetooth 5.2 connectivity'
    ],
    specs: {
      'Driver Size': '40 mm',
      'Frequency Response': '20Hz - 40kHz',
      'Weight': '250g',
      'Charging Port': 'USB-C'
    },
    isNew: true
  },
  {
    id: 'el-2',
    name: 'Horizon Smart Watch',
    category: 'Electronics',
    description: 'Elevate your daily routine with a premium smartwatch. Tracks your heart rate, sleep quality, blood oxygen, and physical activities in real time. Featuring an elegant always-on AMOLED display and 7-day battery life.',
    price: 199,
    originalPrice: 249,
    rating: 4.6,
    reviews: [
      { id: 'r2-1', author: 'Elena R.', rating: 5, date: '2026-06-15', comment: 'Elegant design that matches formal wear as well as gym gear. Battery lasts a full week easily!' },
      { id: 'r2-2', author: 'David L.', rating: 4, date: '2026-07-28', comment: 'Fitness tracking is very accurate. Screen is bright even under sunlight.' }
    ],
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop&q=80',
    colors: ['#1c1c1c', '#e2d4cf', '#0284c7'],
    inStock: true,
    featured: true,
    features: [
      'Always-On 1.4-inch AMOLED Screen',
      'Bio-Sensor for Heart & SpO2 Monitoring',
      'Built-in Dual-Frequency GPS',
      '5 ATM Water Resistance'
    ],
    specs: {
      'Battery Life': 'Up to 7 days',
      'Compatibility': 'iOS & Android',
      'Case Size': '42 mm',
      'Strap Material': 'Fluoroelastomer'
    }
  },
  {
    id: 'el-3',
    name: 'VibeCast Portable Speaker',
    category: 'Electronics',
    description: 'Small size, monumental acoustics. This waterproof wireless speaker delivers 360-degree room-filling audio with punchy bass. Its rugged design ensures it handles drops, dust, and pool submersions without skipping a beat.',
    price: 129,
    originalPrice: 159,
    rating: 4.5,
    reviews: [
      { id: 'r3-1', author: 'Jackson T.', rating: 5, date: '2026-05-19', comment: 'Perfect beach companion. Dropped it in the water twice and it still plays perfectly.' }
    ],
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800&auto=format&fit=crop&q=80',
    colors: ['#1c1c1c', '#15803d', '#dc2626'],
    inStock: true,
    featured: false,
    features: [
      '360-degree premium surround sound',
      'IP67 Dustproof and Waterproof rating',
      '20-Hour Battery Life',
      'Stereo Pairing to link two speakers'
    ],
    specs: {
      'Output Power': '24 Watts',
      'Connectivity': 'Bluetooth 5.0',
      'Range': 'Up to 100 feet',
      'Battery Capacity': '5200 mAh'
    }
  },
  {
    id: 'el-4',
    name: 'Apex 4K Mirrorless Camera',
    category: 'Electronics',
    description: 'Unleash your creativity with professional-grade imaging. Features a 24.2MP full-frame sensor, ultra-fast real-time autofocus, and stunning 4K uncropped video recording. Ideal for both enthusiasts and experienced creators.',
    price: 899,
    originalPrice: 999,
    rating: 4.9,
    reviews: [
      { id: 'r4-1', author: 'Chloe M.', rating: 5, date: '2026-07-10', comment: 'The low light performance is mindblowing. Autofocus locks onto eyes instantly.' }
    ],
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&auto=format&fit=crop&q=80',
    colors: ['#1c1c1c'],
    inStock: false,
    featured: true,
    features: [
      '24.2 MP Full-Frame CMOS Sensor',
      '5-Axis In-Body Image Stabilization',
      '4K 60p Video Recording',
      'Real-time Eye Autofocus for Humans & Animals'
    ],
    specs: {
      'Lens Mount': 'E-Mount',
      'ISO Range': '100 - 51200',
      'Viewfinder': 'Electronic OLED',
      'Screen': '3-inch Tilting Touchscreen'
    }
  },

  // FASHION (4 items)
  {
    id: 'fa-1',
    name: 'Minimalist Cotton Hoodie',
    category: 'Fashion',
    description: 'Crafted from premium 100% organic cotton French terry. Featuring a heavy, dense knit structure, double-lined hood without drawcords for a clean aesthetic, and dropped shoulders for a perfect relaxed silhouette.',
    price: 79,
    originalPrice: 99,
    rating: 4.7,
    reviews: [
      { id: 'r5-1', author: 'Liam N.', rating: 5, date: '2026-08-02', comment: 'Incredibly thick and soft fabric. Best fitting hoodie I own.' }
    ],
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&auto=format&fit=crop&q=80',
    colors: ['#475569', '#1e293b', '#cbd5e1'],
    sizes: ['S', 'M', 'L', 'XL'],
    inStock: true,
    featured: true,
    features: [
      '100% Certified Organic Cotton',
      'Heavyweight 450 GSM fabric',
      'Pre-shrunk to retain fit',
      'Ribbed cuffs and waistband'
    ],
    specs: {
      'Material': 'Organic Cotton French Terry',
      'Fit': 'Relaxed / Unisex',
      'Care': 'Machine wash cold, tumble dry low'
    }
  },
  {
    id: 'fa-2',
    name: 'Nova Knit Sneakers',
    category: 'Fashion',
    description: 'Modern styling meets exceptional comfort. Engineered with a breathable mesh upper that wraps the foot like a sock, and a high-rebound cushioning midsole. Made using recycled materials to reduce carbon footprint.',
    price: 120,
    originalPrice: 150,
    rating: 4.6,
    reviews: [
      { id: 'r6-1', author: 'Sarah P.', rating: 4, date: '2026-07-22', comment: 'Feels like walking on clouds. Excellent breathability during warm days.' }
    ],
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&auto=format&fit=crop&q=80',
    colors: ['#ffffff', '#1c1c1c', '#b91c1c'],
    sizes: ['8', '9', '10', '11'],
    inStock: true,
    featured: true,
    features: [
      'Seamless engineered knit upper',
      'Ultra-responsive EVA foam midsole',
      'Recycled ocean plastic construction',
      'High-traction rubber outsole pods'
    ],
    specs: {
      'Weight': '280g (Size 9)',
      'Drop': '8 mm',
      'Closure': 'Lace-up'
    }
  },
  {
    id: 'fa-3',
    name: 'City Waterproof Backpack',
    category: 'Fashion',
    description: 'The ultimate commuter backpack. Sleek, matte polyurethane shell blocks heavy rains, while a padded 16-inch laptop pocket keeps tech secure. Ergonomic straps and backing allow dry, comfortable transit.',
    price: 110,
    originalPrice: 135,
    rating: 4.4,
    reviews: [
      { id: 'r7-1', author: 'Tom H.', rating: 4, date: '2026-08-05', comment: 'Fits my MacBook Pro 16 perfectly. Truly waterproof, rode in a heavy storm and everything inside was bone dry.' }
    ],
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&auto=format&fit=crop&q=80',
    colors: ['#1c1c1c', '#334155'],
    inStock: true,
    featured: false,
    features: [
      'Waterproof TPU-coated fabric',
      'Padded sleeve for up to 16-inch laptop',
      'Magnetic roll-top closure',
      'Hidden passport and phone pocket'
    ],
    specs: {
      'Capacity': '22 Liters',
      'Dimensions': '48 x 30 x 15 cm',
      'Material': '900D Polyester with TPU coating'
    }
  },
  {
    id: 'fa-4',
    name: 'Taylor Oversized Trench Coat',
    category: 'Fashion',
    description: 'A timeless silhouette updated with modern proportions. Made of water-repellent structured cotton twill, featuring storm flaps, a double-breasted button front, and an adjustable waist belt for structural styling.',
    price: 210,
    originalPrice: 260,
    rating: 4.7,
    reviews: [
      { id: 'r8-1', author: 'Amelie J.', rating: 5, date: '2026-04-12', comment: 'Drapes beautifully. The details, buttons, and stitching feel incredibly high-end.' }
    ],
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&auto=format&fit=crop&q=80',
    colors: ['#d6d3d1', '#1c1c1c'],
    sizes: ['XS', 'S', 'M', 'L'],
    inStock: true,
    featured: false,
    features: [
      'Water-repellent double-weave twill',
      'Detachable throat latch and belt',
      'Deep welt hand warmer pockets',
      'Fully lined with custom cupro blend'
    ],
    specs: {
      'Composition': '70% Cotton, 30% Polyester',
      'Origin': 'Made in Portugal',
      'Care': 'Dry clean recommended'
    },
    isNew: true
  },

  // HOME (4 items)
  {
    id: 'ho-1',
    name: 'Luna Ceramic Desk Lamp',
    category: 'Home',
    description: 'Add architectural warmth to your workspaces. This hand-thrown ceramic base features a textured matte glaze, paired with a structured linen shade that diffuses light gently. Includes a dimmable LED bulb.',
    price: 65,
    originalPrice: 85,
    rating: 4.8,
    reviews: [
      { id: 'r9-1', author: 'Nadia B.', rating: 5, date: '2026-07-29', comment: 'Provides beautiful cozy ambient light. Looks like an expensive art gallery piece.' }
    ],
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800&auto=format&fit=crop&q=80',
    colors: ['#fafaf9', '#e7e5e4'],
    inStock: true,
    featured: true,
    features: [
      'Handcrafted natural ceramic base',
      '100% linen shade for warm diffusion',
      'Full-range dimmable rotary switch',
      'Energy-efficient LED bulb included'
    ],
    specs: {
      'Height': '35 cm',
      'Diameter': '22 cm',
      'Bulb Base': 'E26 Standard',
      'Cord Length': '1.8 m woven fabric'
    }
  },
  {
    id: 'ho-2',
    name: 'Santal & Amber Soy Candle Set',
    category: 'Home',
    description: 'Transform the aroma of your home with our signature scents. Poured by hand using natural soy wax and lead-free cotton wicks, enclosed in sleek amber glass jars. Notes of Australian sandalwood, warm amber, and hints of cardamom.',
    price: 34,
    originalPrice: 42,
    rating: 4.5,
    reviews: [
      { id: 'r10-1', author: 'Isabella M.', rating: 5, date: '2026-06-30', comment: 'Smells amazing even when not lit. Clean burn and long lasting!' }
    ],
    image: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?w=800&auto=format&fit=crop&q=80',
    colors: ['#d97706'],
    inStock: true,
    featured: false,
    features: [
      '100% natural, biodegradable soy wax',
      'Premium essential oil fragrance profile',
      '50-hour burn time per candle jar',
      'Cruelty-free, phthalate-free, vegan formulation'
    ],
    specs: {
      'Wax Weight': '220g / 7.8 oz each',
      'Wick Type': 'Cotton (Lead-free)',
      'Dimensions': '9 x 7.5 cm'
    }
  },
  {
    id: 'ho-3',
    name: 'ErgoDraft Task Chair',
    category: 'Home',
    description: 'Engineered for focus and wellness. Features synchronized posture tilting, height-adjustable padded armrests, and dynamic elastic mesh support that matches your spine structure to eliminate strain.',
    price: 320,
    originalPrice: 380,
    rating: 4.6,
    reviews: [
      { id: 'r11-1', author: 'William P.', rating: 4, date: '2026-08-11', comment: 'My back pain vanished after using this for a week. Solid adjustments.' }
    ],
    image: 'https://images.unsplash.com/photo-1505797149-43b0069ec26b?w=800&auto=format&fit=crop&q=80',
    colors: ['#1c1c1c', '#64748b'],
    inStock: true,
    featured: true,
    features: [
      'Synchronous tilt with lock settings',
      'Breathable, tear-resistant Korean mesh back',
      '3D adjustable soft-padded armrests',
      'Heavy-duty aluminum base with silent casters'
    ],
    specs: {
      'Weight Capacity': 'Up to 136 kg',
      'Seat Depth': '48 cm',
      'Gas Lift Class': 'Class 4 cylinder'
    }
  },
  {
    id: 'ho-4',
    name: 'Aero Minimalist Wall Clock',
    category: 'Home',
    description: 'A quiet monument to time. Features a premium sweeping movement mechanism that eliminates ticking noises, set behind ultra-clear tempered glass and enclosed by a seamless aluminum bezel ring.',
    price: 55,
    originalPrice: 70,
    rating: 4.3,
    reviews: [
      { id: 'r12-1', author: 'Lucas F.', rating: 4, date: '2026-05-02', comment: 'Completely silent. Simple and sleek dial face.' }
    ],
    image: 'https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=800&auto=format&fit=crop&q=80',
    colors: ['#ffffff', '#1c1c1c'],
    inStock: true,
    featured: false,
    features: [
      'Ultra-silent sweep quartz mechanism',
      'Anodized aluminum casing frame',
      'Tempered anti-reflective glass face',
      'Minimalist dial without indices'
    ],
    specs: {
      'Diameter': '30 cm',
      'Depth': '4 cm',
      'Power Source': '1 AA battery (not included)'
    }
  },

  // ACCESSORIES (4 items)
  {
    id: 'ac-1',
    name: 'Spectra Polarized Sunglasses',
    category: 'Accessories',
    description: 'Modern lines with advanced optics. Handcrafted from cellulose bio-acetate, featuring durable spring hinges and polarized lenses that ensure 100% UV protection and high-contrast visual clarity.',
    price: 85,
    originalPrice: 110,
    rating: 4.7,
    reviews: [
      { id: 'r13-1', author: 'Oliver R.', rating: 5, date: '2026-07-04', comment: 'Extremely lightweight and the lenses are super crisp. Got many compliments.' }
    ],
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800&auto=format&fit=crop&q=80',
    colors: ['#1c1c1c', '#7c2d12'],
    inStock: true,
    featured: false,
    features: [
      'Handmade biodegradable acetate frames',
      'Polarized Scratch-Resistant TAC lenses',
      '100% Protection from UVA/UVB rays',
      'Reinforced 5-barrel metal hinges'
    ],
    specs: {
      'Width': '142 mm',
      'Bridge Size': '20 mm',
      'Temple Length': '145 mm'
    }
  },
  {
    id: 'ac-2',
    name: 'Orion Leather Cardholder',
    category: 'Accessories',
    description: 'Declutter your pockets. Handcrafted using premium vegetable-tanned Italian leather that matures with a beautiful patina over time. Equipped with an RFID-blocking interior lining to prevent wireless theft.',
    price: 45,
    originalPrice: 60,
    rating: 4.8,
    reviews: [
      { id: 'r14-1', author: 'Leo M.', rating: 5, date: '2026-08-01', comment: 'Quality leather, precise stitching. Fits 6 cards and folded cash without bulging.' }
    ],
    image: 'https://images.unsplash.com/photo-1627124118123-e4d31159ed17?w=800&auto=format&fit=crop&q=80',
    colors: ['#78350f', '#1c1c1c', '#1e3a8a'],
    inStock: true,
    featured: true,
    features: [
      'Full-grain vegetable-tanned leather',
      'RFID-blocking technology protective lining',
      '4 card slots and central cash compartment',
      'Hand-burnished waxed edges'
    ],
    specs: {
      'Dimensions': '10.2 x 7.4 x 0.4 cm',
      'Weight': '35g',
      'Origin': 'Handcrafted in Italy'
    },
    isNew: true
  },
  {
    id: 'ac-3',
    name: 'HydroLoop Insulated Flask',
    category: 'Accessories',
    description: 'Keep drinks temperature-perfect all day. Vacuum-insulated double-wall construction keeps water icy cold for 24 hours or steaming hot for 12. Featuring a durable powder-coated body and leak-proof carry lid.',
    price: 38,
    originalPrice: 48,
    rating: 4.6,
    reviews: [
      { id: 'r15-1', author: 'Maya N.', rating: 4, date: '2026-06-18', comment: 'No metallic taste, holds ice overnight. The handle makes it super easy to carry.' }
    ],
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=800&auto=format&fit=crop&q=80',
    colors: ['#0f172a', '#e2e8f0', '#06b6d4'],
    inStock: true,
    featured: false,
    features: [
      'Double-wall vacuum temp insulation',
      'Premium 18/8 food-grade stainless steel',
      'BPA-free and toxic-free structure',
      'Sweat-proof outer powder coating'
    ],
    specs: {
      'Capacity': '750 ml / 25 oz',
      'Cold Retention': 'Up to 24 hours',
      'Hot Retention': 'Up to 12 hours'
    }
  },
  {
    id: 'ac-4',
    name: 'Helios Brass Statement Ring',
    category: 'Accessories',
    description: 'A bold sculptural piece. Handcrafted from recycled jeweler-grade brass, showcasing a clean geometric silhouette with a lightly textured finish. Designed to be worn solo or stacked.',
    price: 58,
    originalPrice: 75,
    rating: 4.4,
    reviews: [
      { id: 'r16-1', author: 'Niko S.', rating: 4, date: '2026-04-20', comment: 'Beautiful finish, has a pleasant weight. Very unique geometric look.' }
    ],
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&auto=format&fit=crop&q=80',
    colors: ['#d97706'],
    sizes: ['6', '7', '8'],
    inStock: true,
    featured: false,
    features: [
      'Recycled solid lead-free brass core',
      'Protective high-shine micro-plating',
      'Slightly brushed organic surface',
      'Hypoallergenic composition'
    ],
    specs: {
      'Band Width': '8 mm',
      'Finish': 'Polished Brass',
      'Maintenance': 'Keep dry, clean with soft cloth'
    }
  },

  // SPORTS (4 items)
  {
    id: 'sp-1',
    name: 'FlexGrip Cork Yoga Mat',
    category: 'Sports',
    description: 'Superior slip resistance, naturally. Crafted with a premium natural cork top sheet that offers incredible grip which actually increases when damp from sweat. Supported by a natural rubber backing for cushioning.',
    price: 68,
    originalPrice: 85,
    rating: 4.8,
    reviews: [
      { id: 'r17-1', author: 'Emma G.', rating: 5, date: '2026-08-01', comment: 'Outstanding grip! No sliding around during hot yoga. Smells fresh and woodsy too.' }
    ],
    image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=800&auto=format&fit=crop&q=80',
    colors: ['#b45309'],
    inStock: true,
    featured: true,
    features: [
      'Antimicrobial, self-cleaning organic cork',
      'High-density 100% natural tree rubber base',
      'Extra-wide dimensions for movement freedom',
      'Completely non-toxic and PVC-free'
    ],
    specs: {
      'Dimensions': '183 x 66 cm',
      'Thickness': '5 mm',
      'Weight': '2.4 kg'
    }
  },
  {
    id: 'sp-2',
    name: 'Cast Iron Adjustable Kettlebell',
    category: 'Sports',
    description: 'A complete home gym in a single piece. Replace multiple kettlebells with one space-saving adjustable unit. Easily adjust the load in seconds from 5 kg up to 18 kg with a secure lock dial.',
    price: 145,
    originalPrice: 180,
    rating: 4.7,
    reviews: [
      { id: 'r18-1', author: 'Ryan B.', rating: 5, date: '2026-07-15', comment: 'Incredibly space efficient. Lock mechanism feels extremely solid and safe.' }
    ],
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=800&auto=format&fit=crop&q=80',
    colors: ['#1c1c1c', '#64748b'],
    inStock: true,
    featured: false,
    features: [
      'Powder-coated cast iron weight plates',
      'Speedy slide-lock adjustment dial system',
      'Ergonomic broad handle for double-hand grips',
      'Flat rubber base protects home flooring'
    ],
    specs: {
      'Weight Range': '5 kg to 18 kg (11 to 40 lbs)',
      'Adjustments': '5 steps (5, 8, 11, 15, 18 kg)',
      'Handle Diameter': '33 mm'
    }
  },
  {
    id: 'sp-3',
    name: 'Apex Smart Jump Rope',
    category: 'Sports',
    description: 'Bring data-driven intelligence to your cardio. Tracks jump count, workout duration, calories burned, and tangential velocity. Syncs immediately with your fitness app and features embedded LED display.',
    price: 49,
    originalPrice: 65,
    rating: 4.4,
    reviews: [
      { id: 'r19-1', author: 'Liam S.', rating: 4, date: '2026-05-18', comment: 'App connection is seamless. LED handles feel balanced and premium.' }
    ],
    image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=800&auto=format&fit=crop&q=80',
    colors: ['#1c1c1c', '#3b82f6'],
    inStock: true,
    featured: false,
    features: [
      'Magnetic Hall sensor jump count accuracy',
      'Integrated LED status and count display',
      'Premium ball bearings for smooth spinning',
      'Adjustable steel cable wrapped in PVC'
    ],
    specs: {
      'Battery Life': 'Up to 30 days',
      'Cable Length': '3.0 m (Adjustable)',
      'Charging': 'Micro-USB'
    }
  },
  {
    id: 'sp-4',
    name: 'Endeavor Leather Gym Duffle',
    category: 'Sports',
    description: 'Travel from boardroom to weights in style. Crafted with water-resistant full-grain leather, featuring a ventilated separate shoe compartment and multiple pockets for tech, straps, and shakers.',
    price: 185,
    originalPrice: 220,
    rating: 4.6,
    reviews: [
      { id: 'r20-1', author: 'Austin G.', rating: 5, date: '2026-07-09', comment: 'Beautiful gym bag. Separated shoe tunnel works great for keeping clothes smelling fresh.' }
    ],
    image: 'https://images.unsplash.com/photo-1524498250077-390f9e378fc0?w=800&auto=format&fit=crop&q=80',
    colors: ['#1c1c1c', '#7c2d12'],
    inStock: true,
    featured: true,
    features: [
      'Full-grain water-resistant calfskin leather',
      'Ventilated side tunnel for shoes/laundry',
      'Padded adjustable shoulder strap',
      'Durable YKK water-guard zippers'
    ],
    specs: {
      'Dimensions': '50 x 28 x 26 cm',
      'Capacity': '36 Liters',
      'Weight': '1.3 kg'
    },
    isNew: true
  },

  // BEAUTY (4 items)
  {
    id: 'be-1',
    name: 'GlowGlow Hyaluronic Serum',
    category: 'Beauty',
    description: 'Quench dehydrated skin instantly. Blends multiple molecular weights of hyaluronic acid with soothing vitamin B5. Absorbs instantly to lock in deep hydration, plump fine lines, and restore a luminous glow.',
    price: 42,
    originalPrice: 55,
    rating: 4.9,
    reviews: [
      { id: 'r21-1', author: 'Sophia A.', rating: 5, date: '2026-08-10', comment: 'An absolute game changer. My dry patches disappeared in just 3 days!' }
    ],
    image: 'https://images.unsplash.com/photo-1608248597481-496100c8c836?w=800&auto=format&fit=crop&q=80',
    colors: ['#ffffff'],
    inStock: true,
    featured: true,
    features: [
      'Multi-depth moisture binding formulation',
      'Infused with 2% Panthenol (Vitamin B5)',
      '100% Fragrance-free and oil-free',
      'Vegan and cruelty-free certified'
    ],
    specs: {
      'Volume': '30 ml / 1.0 fl oz',
      'Skin Type': 'All types, including sensitive',
      'Ph': '5.5 - 6.0'
    }
  },
  {
    id: 'be-2',
    name: 'Natural Jade Roller & Gua Sha Set',
    category: 'Beauty',
    description: 'Ancient beauty rituals for modern skin. Carved from 100% natural, premium grade-A xiuyan jade. Promotes lymphatic drainage, improves facial blood circulation, and enhances the absorption of serums and oils.',
    price: 38,
    originalPrice: 48,
    rating: 4.6,
    reviews: [
      { id: 'r22-1', author: 'Mia C.', rating: 4, date: '2026-06-25', comment: 'Using it cold in the morning is amazing for depuffing my eyes. Solid, high-quality stone.' }
    ],
    image: 'https://images.unsplash.com/photo-1617897903246-719242758050?w=800&auto=format&fit=crop&q=80',
    colors: ['#a7f3d0'],
    inStock: true,
    featured: false,
    features: [
      '100% authentic, hand-carved natural jade',
      'Silky smooth, noise-free silicone rollers',
      'Reinforced heavy-duty metal frame handles',
      'Comes with instruction facial-mapping guide'
    ],
    specs: {
      'Jade Origin': 'Xiuyan, China',
      'Gua Sha Shape': 'Classic heart design',
      'Packaging': 'Eco-friendly storage box'
    }
  },
  {
    id: 'be-3',
    name: 'SilkNectar Nourishing Hair Oil',
    category: 'Beauty',
    description: 'Transform dry, frizzy strands into pure silk. Formulated with cold-pressed argan oil, organic jojoba, and rosehip seed extract. Provides lightweight moisture, heat protection, and mirror-like shine without heavy residue.',
    price: 36,
    originalPrice: 45,
    rating: 4.7,
    reviews: [
      { id: 'r23-1', author: 'Chloe G.', rating: 5, date: '2026-07-31', comment: 'Smells like a premium spa. Controls frizz without making my fine hair look greasy.' }
    ],
    image: 'https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=800&auto=format&fit=crop&q=80',
    colors: ['#fbbf24'],
    inStock: true,
    featured: false,
    features: [
      'Rich in vitamin E and essential fatty acids',
      'Thermo-protective shield up to 230 degrees C',
      'Deeply conditions split ends',
      'Zero silicones, sulfates, or parabens'
    ],
    specs: {
      'Volume': '50 ml / 1.7 fl oz',
      'Application': 'Damp or dry hair',
      'Fragrance': 'Mild citrus and sandalwood'
    }
  },
  {
    id: 'be-4',
    name: 'Rose Clay Detox Mask',
    category: 'Beauty',
    description: 'Reveal refined, soft skin. Clarifying pink clay gently draws out impurities, oils, and environmental pollutants, while organic rosewater and chamomile extract calm redness and preserve natural moisture.',
    price: 28,
    originalPrice: 36,
    rating: 4.5,
    reviews: [
      { id: 'r24-1', author: 'Lily P.', rating: 4, date: '2026-08-04', comment: 'Very gentle clay mask. It doesn’t strip my skin or leave it feeling super tight.' }
    ],
    image: 'https://images.unsplash.com/photo-1567894340315-735d7c361db0?w=800&auto=format&fit=crop&q=80',
    colors: ['#fda4af'],
    inStock: true,
    featured: true,
    features: [
      'French pink clay binds impurities',
      'Organic Bulgarian rosewater base',
      'Rich in skin-loving minerals',
      'Dries comfortably in 10 minutes'
    ],
    specs: {
      'Weight': '100g / 3.5 oz',
      'Usage': '1-2 times weekly',
      'Cruelty Free': 'Yes'
    },
    isNew: true
  }
];
