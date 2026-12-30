export type PageRoute =
  | 'home'
  | 'about'
  | 'menu'
  | 'gallery'
  | 'contact'
  | 'location';

export type MenuCategory =
  | 'Starters'
  | 'BBQ'
  | 'Main Course'
  | 'Continental'
  | 'Desserts'
  | 'Drinks';

export type PlateMotif =
  | 'botanical'
  | 'ember'
  | 'hearth'
  | 'wave'
  | 'pastry'
  | 'glass';

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  description: string;
  price: number;
  featured?: boolean;
  /** Generated high-resolution photograph URL when available */
  image?: string;
  /** Accessible alt text for the dish photo or editorial artwork */
  imageAlt: string;
  /** Subtle focal crop for shared photography */
  objectPosition?: string;
  /** Optional zoom factor for detail crops */
  imageScale?: number;
  /** Optional quiet inline note (e.g. Vegetarian, Signature) */
  note?: string;
  /** Visual plate motif for secondary dishes without a dedicated photo */
  motif: PlateMotif;
  /** Subtle tonal surface variant for typographic dish plates */
  plateVariant: 'charcoal' | 'amber' | 'linen';
}

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  category: 'Interiors' | 'Signature Plates' | 'Details';
  image: string;
  alt: string;
  objectPosition?: string;
  aspectClass: string;
  spanClass?: string;
}

export interface TeamMember {
  id: string;
  initials: string;
  name: string;
  role: string;
  discipline: string;
  bio: string;
}

export interface RestaurantValue {
  index: string;
  title: string;
  description: string;
}

export interface SeoMeta {
  title: string;
  description: string;
}

/**
 * Generated image assets bundled under /src/assets/images/
 * Replace paths here when customizing the site for another client.
 */
export const IMAGES = {
  heroDiningRoom: '/src/assets/images/hero_dining_room_1798590008486.jpg',
  burrataStarter: '/src/assets/images/dish_burrata_starter_1798590009647.jpg',
  lentilVeloute: '/src/assets/images/dish_lentil_veloute_1798590648520.jpg',
  bbqPlatter: '/src/assets/images/dish_bbq_platter_1798590009610.jpg',
  saffronLamb: '/src/assets/images/dish_saffron_lamb_1798590009708.jpg',
  chickenHandi: '/src/assets/images/dish_chicken_handi_1798590648466.jpg',
  continentalSeaBass:
    '/src/assets/images/dish_continental_sea_bass_1798590010103.jpg',
  ribeyeSteak: '/src/assets/images/dish_ribeye_steak_1798590650018.jpg',
  saffronDessert: '/src/assets/images/dish_saffron_dessert_1798590010767.jpg',
  chocolateTorte: '/src/assets/images/dish_chocolate_torte_1798590649018.jpg',
  saffronSpritz: '/src/assets/images/drink_saffron_spritz_1798590649754.jpg',
  kashmiriChai: '/src/assets/images/drink_kashmiri_chai_1798590649165.jpg',
} as const;

/**
 * Single source of truth for business identity, contact info, SEO, and copy.
 * Update this object to rebrand the website for another restaurant.
 */
export const BUSINESS = {
  name: 'Linen & Stone',
  cuisine: 'Fine Dining',
  tagline: 'Fresh flavours, served with warmth',
  currency: 'PKR',
  /** International format, digits only (no +, spaces, or dashes) */
  whatsappNumber: '923012345678',
  displayPhone: '+92 301 2345678',
  email: 'reservations@linenandstone.pk',
  address: 'Islamabad, Pakistan',
  addressDetail: 'Islamabad, Federal Capital Territory, Pakistan',
  /** Query passed to Google Maps Embed & Get Directions links */
  mapQuery: 'Islamabad, Pakistan',
  openingHours: {
    days: 'Daily',
    hours: '12:00 PM to 12:00 AM',
    short: 'Daily, 12:00 PM – 12:00 AM',
    lastOrder: 'Last kitchen order at 11:15 PM',
  },
  intro: {
    eyebrow: 'The Table',
    heading: 'Quiet fire, honest seasons, and rooms built for lingering.',
    paragraphs: [
      'Linen & Stone brings together the warmth of South Asian hearth cooking and the measured clarity of contemporary continental plating. Each dish begins with fresh produce sourced from northern valleys and coastal suppliers.',
      'Set beneath honed limestone walls and soft brass light in Islamabad, our dining room is paced for unhurried lunches, family gatherings, and late evening dinners.',
    ],
  },
  story: {
    eyebrow: 'Our Story',
    heading: 'Rooted in simple materials and unhurried craft.',
    lead: 'We named the restaurant after the two textures that anchor our room: crisp cream linen softened by daily use, and dark local stone warmed by candlelight.',
    paragraphs: [
      'Founded in Islamabad, Linen & Stone began with a focused idea — pair the smoky restraint of live charcoal with seasonal sauces, whole spices toasted to order, and thoughtful continental technique.',
      'Rather than chasing sprawling menus or loud spectacle, our kitchen edits each course down to balance, temperature, and aroma. Breads are blistered moments before service, saffron is steeped slowly each afternoon, and stocks simmer overnight.',
      'Whether you join us at the table or send an order home through WhatsApp, every dish is packed and finished with the same care.',
    ],
  },
  values: [
    {
      index: '01.',
      title: 'Fresh Ingredients',
      description:
        'Whole spices, seasonal herbs, orchard figs, and responsibly chosen meats delivered daily and prepared in small batches.',
    },
    {
      index: '02.',
      title: 'Fire & Patience',
      description:
        'Hardwood embers, slow reductions, and careful resting times allow natural flavours to come forward without heaviness.',
    },
    {
      index: '03.',
      title: 'Served with Warmth',
      description:
        'Attentive, calm hospitality where every table feels welcomed, unhurried, and genuinely cared for from first pour to tea.',
    },
  ] as RestaurantValue[],
  team: [
    {
      id: 'chef-tariq',
      initials: 'TM',
      name: 'Tariq Mahmood',
      role: 'Executive Chef',
      discipline: 'Hearth & Seasonal Menu',
      bio: 'Leads the kitchen direction at Linen & Stone, shaping our balance of slow-braised mains, whole-spice infusions, and contemporary plating.',
    },
    {
      id: 'chef-amna',
      initials: 'AQ',
      name: 'Amna Qureshi',
      role: 'Head of Pastry & Breads',
      discipline: 'Tarts, Flatbreads & Infusions',
      bio: 'Oversees our warm blistered flatbreads, saffron-steeped desserts, poached seasonal fruit, and evening tea pairings.',
    },
    {
      id: 'chef-salman',
      initials: 'SR',
      name: 'Salman Raza',
      role: 'Grill & Larder Chef',
      discipline: 'Open-Fire BBQ & Starters',
      bio: 'Manages the charcoal hearth, dry-rub marinades, cold starters, and vibrant chutneys prepared fresh before every service.',
    },
  ] as TeamMember[],
  locationNotes: [
    {
      title: 'Service Hours',
      detail: 'Open daily from 12:00 PM to 12:00 AM for lunch, afternoon plates, dinner, and WhatsApp takeaway.',
    },
    {
      title: 'Pickup & Delivery',
      detail: 'Place your order through the menu bag and send it directly on WhatsApp for quick coordination across Islamabad.',
    },
    {
      title: 'Group Dining',
      detail: 'For larger tables or evening arrangements, reach out via our Contact page or message us directly on WhatsApp.',
    },
  ],
  seo: {
    home: {
      title: 'Linen & Stone – Fine Dining Restaurant in Islamabad',
      description:
        'Fresh flavours, served with warmth. Discover seasonal fine dining, charcoal BBQ, and continental dishes at Linen & Stone in Islamabad.',
    },
    about: {
      title: 'About Linen & Stone – Our Story & Kitchen Team',
      description:
        'Learn about the philosophy, culinary values, and kitchen team behind Linen & Stone fine dining restaurant in Islamabad.',
    },
    menu: {
      title: 'Menu – Linen & Stone Fine Dining | Order on WhatsApp',
      description:
        'Browse starters, BBQ, main courses, continental plates, desserts, and drinks in PKR. Filter, search, and send your order on WhatsApp.',
    },
    gallery: {
      title: 'Gallery – Linen & Stone Dining Room & Dishes',
      description:
        'Explore photography of the candlelit dining room, charcoal-seared mains, starters, and saffron desserts at Linen & Stone.',
    },
    contact: {
      title: 'Contact Linen & Stone – Direct WhatsApp Inquiries',
      description:
        'Send a message to Linen & Stone in Islamabad via our validated WhatsApp inquiry form for dining questions and orders.',
    },
    location: {
      title: 'Location & Hours – Linen & Stone Islamabad',
      description:
        'Find Linen & Stone in Islamabad with an embedded Google Map, directions link, and daily opening hours from 12:00 PM to 12:00 AM.',
    },
  } as Record<PageRoute, SeoMeta>,
} as const;

export const MENU_CATEGORIES: MenuCategory[] = [
  'Starters',
  'BBQ',
  'Main Course',
  'Continental',
  'Desserts',
  'Drinks',
];

export const MENU_ITEMS: MenuItem[] = [
  // STARTERS (4)
  {
    id: 'starter-fig-burrata',
    name: 'Charred Fig & Burrata',
    category: 'Starters',
    description:
      'Creamy artisan burrata paired with blistered orchard figs, warm saffron honey, toasted pine nuts, and micro basil.',
    price: 2150,
    featured: true,
    image: IMAGES.burrataStarter,
    imageAlt:
      'Charred heirloom figs and creamy burrata drizzled with golden saffron honey and pine nuts on a matte cream plate',
    note: 'Vegetarian',
    motif: 'botanical',
    plateVariant: 'linen',
  },
  {
    id: 'starter-smoked-lentil-veloute',
    name: 'Smoked Lentil & Cumin Velouté',
    category: 'Starters',
    description:
      'Slow-simmered red lentil soup finished with browned garlic butter, crisp shallots, lemon oil, and toasted sourdough.',
    price: 1180,
    image: IMAGES.lentilVeloute,
    imageAlt:
      'Smoked red lentil and cumin veloute soup swirled with golden garlic butter, crisp shallots, and toasted sourdough',
    note: 'Warm Starter',
    motif: 'botanical',
    plateVariant: 'charcoal',
  },
  {
    id: 'starter-roasted-cauliflower',
    name: 'Charred Cauliflower & Tahini',
    category: 'Starters',
    description:
      'Caramelised florets over whipped sesame tahini with pomegranate jewels, green chili herb oil, and toasted almonds.',
    price: 1450,
    image: IMAGES.burrataStarter,
    objectPosition: '54% 62%',
    imageScale: 1.32,
    imageAlt:
      'Caramelised starter plate drizzled with golden saffron oil and toasted nuts on warm stoneware',
    note: 'Vegetarian',
    motif: 'botanical',
    plateVariant: 'amber',
  },
  {
    id: 'starter-crispy-calamari',
    name: 'Peppercorn Calamari Rings',
    category: 'Starters',
    description:
      'Lightly dusted squid flash-fried crisp with crushed black pepper, charred lime, and saffron garlic aioli.',
    price: 2290,
    image: IMAGES.continentalSeaBass,
    objectPosition: '48% 58%',
    imageScale: 1.28,
    imageAlt:
      'Crisp golden seafood starter plated over warm saffron sauce with green herb oil droplets',
    note: 'Seafood',
    motif: 'wave',
    plateVariant: 'charcoal',
  },

  // BBQ (4)
  {
    id: 'bbq-hearth-platter',
    name: 'Hearth BBQ Tasting Platter',
    category: 'BBQ',
    description:
      'Charcoal-grilled saffron chicken malai boti and spiced lamb seekh skewers over blistered flatbread with mint pistachio chutney.',
    price: 4450,
    featured: true,
    image: IMAGES.bbqPlatter,
    imageAlt:
      'Charcoal-grilled saffron chicken malai boti and spiced lamb seekh skewers served on flatbread with mint pistachio chutney',
    note: 'For Two',
    motif: 'ember',
    plateVariant: 'charcoal',
  },
  {
    id: 'bbq-malai-boti',
    name: 'Saffron Malai Boti Skewers',
    category: 'BBQ',
    description:
      'Free-range chicken thighs marinated overnight in cream, green cardamom, and saffron, grilled over live hardwood embers.',
    price: 2350,
    image: IMAGES.bbqPlatter,
    objectPosition: '28% 48%',
    imageScale: 1.5,
    imageAlt:
      'Charcoal-grilled saffron chicken malai boti skewers with charred scallions on warm flatbread',
    note: 'Mild',
    motif: 'ember',
    plateVariant: 'amber',
  },
  {
    id: 'bbq-lamb-seekh',
    name: 'Charcoal Lamb Seekh Kebab',
    category: 'BBQ',
    description:
      'Hand-minced lamb seasoned with roasted coriander seed, mint, and smoked paprika, finished with crispy garlic chips.',
    price: 2590,
    image: IMAGES.bbqPlatter,
    objectPosition: '60% 62%',
    imageScale: 1.55,
    imageAlt:
      'Spiced lamb seekh kebabs topped with mint pistachio chutney and crisp garlic chips',
    note: 'House Spice',
    motif: 'ember',
    plateVariant: 'charcoal',
  },
  {
    id: 'bbq-behari-beef',
    name: 'Smoked Beef Behari Boti',
    category: 'BBQ',
    description:
      'Tender beef strips rubbed with mustard oil, fried onion paste, and toasted whole spices, served with pickled red onion.',
    price: 2890,
    image: IMAGES.ribeyeSteak,
    objectPosition: '32% 56%',
    imageScale: 1.42,
    imageAlt:
      'Smoked chargrilled beef slices glazed in cracked spice jus on dark stoneware',
    note: 'Charcoal Grill',
    motif: 'ember',
    plateVariant: 'linen',
  },

  // MAIN COURSE (4)
  {
    id: 'main-saffron-lamb-chops',
    name: 'Saffron-Glazed Lamb Chops',
    category: 'Main Course',
    description:
      'Slow-braised and charcoal-seared lamb chops over silky parsnip purée, cardamom jus, crispy shallots, and garden herbs.',
    price: 4600,
    featured: true,
    image: IMAGES.saffronLamb,
    imageAlt:
      'Charcoal-seared lamb chops glazed with saffron cardamom jus over parsnip puree on a dark stoneware plate',
    note: 'Signature',
    motif: 'hearth',
    plateVariant: 'charcoal',
  },
  {
    id: 'main-chicken-karahi',
    name: 'Heirloom Tomato Chicken Handi',
    category: 'Main Course',
    description:
      'Boneless chicken simmered slowly in blistered vine tomatoes, crushed cumin, fresh ginger juliennes, and cultured cream.',
    price: 2950,
    image: IMAGES.chickenHandi,
    imageAlt:
      'Heirloom tomato chicken handi simmering in a matte dark clay pot with fresh ginger juliennes and cultured cream',
    note: 'Clay Pot',
    motif: 'hearth',
    plateVariant: 'amber',
  },
  {
    id: 'main-mutton-roghan',
    name: 'Slow-Braised Mutton Rogan',
    category: 'Main Course',
    description:
      'Bone-in mutton cooked gently with Kashmiri chili oil, fennel, yogurt reduction, and warm saffron basmati rice.',
    price: 3850,
    image: IMAGES.chickenHandi,
    objectPosition: '46% 52%',
    imageScale: 1.4,
    imageAlt:
      'Slow-braised spiced meat served hot in a dark clay pot finished with herb oil and ginger',
    note: 'Chef’s Pot',
    motif: 'hearth',
    plateVariant: 'charcoal',
  },
  {
    id: 'main-smoked-dal-makhani',
    name: 'Overnight Smoked Dal',
    category: 'Main Course',
    description:
      'Whole black lentils steeped for sixteen hours over low heat with tomato passata, cultured butter, and charcoal smoke.',
    price: 1980,
    image: IMAGES.lentilVeloute,
    objectPosition: '40% 56%',
    imageScale: 1.38,
    imageAlt:
      'Rich slow-simmered smoked lentils finished with browned butter and crispy shallots',
    note: 'Vegetarian',
    motif: 'hearth',
    plateVariant: 'linen',
  },

  // CONTINENTAL (4)
  {
    id: 'cont-sea-bass',
    name: 'Pan-Seared Sea Bass',
    category: 'Continental',
    description:
      'Crisp-skinned sea bass fillet over velvety saffron lemon velouté, charred tenderstem asparagus, and herb fennel oil.',
    price: 4250,
    featured: true,
    image: IMAGES.continentalSeaBass,
    imageAlt:
      'Pan-seared sea bass fillet with golden crisp skin over saffron lemon veloute and charred asparagus',
    note: 'Signature',
    motif: 'wave',
    plateVariant: 'linen',
  },
  {
    id: 'cont-ribeye-steak',
    name: 'Chargrilled Herb Ribeye',
    category: 'Continental',
    description:
      'Prime ribeye seared to your liking with rosemary garlic butter, truffle potato purée, and cracked peppercorn jus.',
    price: 5400,
    image: IMAGES.ribeyeSteak,
    imageAlt:
      'Sliced chargrilled prime herb ribeye steak topped with melting rosemary butter and truffle potato puree',
    note: '300g Cut',
    motif: 'hearth',
    plateVariant: 'charcoal',
  },
  {
    id: 'cont-wild-mushroom-risotto',
    name: 'Wild Mushroom Risotto',
    category: 'Continental',
    description:
      'Carnaroli rice folded with roasted porcini and oyster mushrooms, aged parmesan, thyme oil, and crispy sage.',
    price: 2950,
    image: IMAGES.saffronLamb,
    objectPosition: '50% 62%',
    imageScale: 1.35,
    imageAlt:
      'Silky savoury puree and seared herb main dish plated on dark charcoal stoneware',
    note: 'Vegetarian',
    motif: 'botanical',
    plateVariant: 'amber',
  },
  {
    id: 'cont-lemon-herb-chicken',
    name: 'Tarragon Roast Chicken Supreme',
    category: 'Continental',
    description:
      'Golden pan-roasted breast served with charred baby carrots, blistered shallot jus, and whipped cream potatoes.',
    price: 3150,
    image: IMAGES.continentalSeaBass,
    objectPosition: '56% 48%',
    imageScale: 1.24,
    imageAlt:
      'Pan-roasted golden continental fillet served with charred green vegetables and herb oil',
    note: 'Classic Plate',
    motif: 'hearth',
    plateVariant: 'charcoal',
  },

  // DESSERTS (4)
  {
    id: 'dessert-saffron-tart',
    name: 'Saffron Pistachio Tart',
    category: 'Desserts',
    description:
      'Warm cardamom and pistachio frangipane tart served with spiced poached pear and silky clotted cream.',
    price: 1650,
    image: IMAGES.saffronDessert,
    imageAlt:
      'Warm saffron cardamom pistachio tart alongside poached pear and clotted cream on a dark stoneware plate',
    note: 'Signature',
    motif: 'pastry',
    plateVariant: 'charcoal',
  },
  {
    id: 'dessert-dark-chocolate-torte',
    name: 'Sea Salt Chocolate Torte',
    category: 'Desserts',
    description:
      'Dense 70% dark chocolate ganache slice dusted with smoked cocoa nibs and served alongside roasted hazelnut gelato.',
    price: 1580,
    image: IMAGES.chocolateTorte,
    imageAlt:
      'Dense sea salt dark chocolate ganache torte slice paired with roasted hazelnut gelato on a charcoal plate',
    note: 'Served Cool',
    motif: 'pastry',
    plateVariant: 'amber',
  },
  {
    id: 'dessert-kulfi-creme',
    name: 'Cardamom Cream Brûlée',
    category: 'Desserts',
    description:
      'Silky green cardamom custard beneath a crisp burnt sugar crust, paired with warm sesame tuile.',
    price: 1420,
    image: IMAGES.saffronDessert,
    objectPosition: '36% 72%',
    imageScale: 1.48,
    imageAlt:
      'Silky cream quenelle and poached spiced pear dessert dusted with pistachio crumbs',
    note: 'Vegetarian',
    motif: 'pastry',
    plateVariant: 'linen',
  },
  {
    id: 'dessert-rose-tres-leches',
    name: 'Saffron Milk Cake',
    category: 'Desserts',
    description:
      'Tender vanilla sponge soaked in saffron and rose-infused sweet milk, finished with whipped chantilly and crushed pistachios.',
    price: 1490,
    image: IMAGES.saffronDessert,
    objectPosition: '66% 44%',
    imageScale: 1.45,
    imageAlt:
      'Saffron-infused pistachio baked dessert garnished with crushed emerald nuts and gold leaf',
    note: 'House Favourite',
    motif: 'pastry',
    plateVariant: 'charcoal',
  },

  // DRINKS (4)
  {
    id: 'drink-saffron-spritz',
    name: 'Saffron Citrus Spritz',
    category: 'Drinks',
    description:
      'Cold-pressed blood orange and grapefruit lifted with steeped saffron syrup, fresh rosemary, and sparkling soda.',
    price: 890,
    image: IMAGES.saffronSpritz,
    imageAlt:
      'Glowing amber saffron citrus spritz in a crystal highball glass with blood orange slice and fresh rosemary',
    note: 'Zero-Proof',
    motif: 'glass',
    plateVariant: 'amber',
  },
  {
    id: 'drink-mint-lime-cooler',
    name: 'Crushed Mint & Lime Cooler',
    category: 'Drinks',
    description:
      'Garden mint gently muddled with fresh lime juice, a pinch of black salt, and chilled mineral fizz.',
    price: 750,
    image: IMAGES.saffronSpritz,
    objectPosition: '48% 36%',
    imageScale: 1.28,
    imageAlt:
      'Sparkling chilled citrus and herb cooler over clear ice in a tall crystal glass',
    note: 'Chilled',
    motif: 'glass',
    plateVariant: 'linen',
  },
  {
    id: 'drink-kashmiri-chai',
    name: 'Cardamom Kashmiri Tea',
    category: 'Drinks',
    description:
      'Slow-whisked pink noon chai infused with crushed green cardamom, roasted pistachios, and toasted almond slivers.',
    price: 680,
    image: IMAGES.kashmiriChai,
    imageAlt:
      'Hot dusty-rose Kashmiri cardamom tea topped with crushed pistachios and almond slivers in a cream stoneware cup',
    note: 'Served Hot',
    motif: 'glass',
    plateVariant: 'charcoal',
  },
  {
    id: 'drink-single-origin-espresso',
    name: 'Double Espresso & Orange Peel',
    category: 'Drinks',
    description:
      'Dark-roast espresso pulled fresh and served alongside a twist of candied orange zest and sparkling water.',
    price: 650,
    image: IMAGES.kashmiriChai,
    objectPosition: '58% 60%',
    imageScale: 1.32,
    imageAlt:
      'Hot artisan stoneware cup and hammered brass spoon on dark charcoal slate by candlelight',
    note: 'Coffee',
    motif: 'glass',
    plateVariant: 'charcoal',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-dining-room',
    title: 'Evening Dining Room',
    caption:
      'Honed charcoal limestone, crisp ivory linen, and soft brass pendant lamps dressed before dusk service in Islamabad.',
    category: 'Interiors',
    image: IMAGES.heroDiningRoom,
    alt: 'Linen & Stone dining room at dusk with charcoal stone walls, cream linen tables, and brass pendant lamps',
    aspectClass: 'aspect-[16/10]',
    spanClass: 'md:col-span-2',
  },
  {
    id: 'gal-lamb-chops',
    title: 'Saffron-Glazed Lamb Chops',
    caption:
      'Slow-braised lamb glazed in cardamom saffron jus, plated over smooth parsnip purée with crispy shallots.',
    category: 'Signature Plates',
    image: IMAGES.saffronLamb,
    alt: 'Saffron-glazed lamb chops on dark stoneware beside cream linen napkin',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-fig-burrata',
    title: 'Charred Fig & Burrata',
    caption:
      'Blistered orchard figs and artisan burrata finished with warm saffron honey and toasted pine nuts.',
    category: 'Signature Plates',
    image: IMAGES.burrataStarter,
    alt: 'Charred figs and creamy burrata drizzled with saffron honey on a ceramic plate',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-bbq-platter',
    title: 'Over Live Embers',
    caption:
      'Saffron chicken malai boti and spiced lamb seekh skewers resting on blistered flatbread with mint chutney.',
    category: 'Signature Plates',
    image: IMAGES.bbqPlatter,
    alt: 'Hearth BBQ platter with saffron chicken skewers and lamb seekh on warm flatbread',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-sea-bass',
    title: 'Pan-Seared Sea Bass',
    caption:
      'Golden crisp skin resting on saffron lemon velouté with charred tenderstem asparagus and fennel oil.',
    category: 'Signature Plates',
    image: IMAGES.continentalSeaBass,
    alt: 'Pan-seared sea bass fillet on saffron veloute with charred asparagus',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-saffron-tart',
    title: 'Saffron Pistachio Tart',
    caption:
      'Warm pistachio frangipane tart served with poached pear and silky clotted cream.',
    category: 'Signature Plates',
    image: IMAGES.saffronDessert,
    alt: 'Warm saffron pistachio tart with poached pear and clotted cream on dark stoneware',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-chicken-handi',
    title: 'Heirloom Tomato Chicken Handi',
    caption:
      'Simmered slowly in a dark clay pot with blistered tomatoes, toasted cumin, ginger juliennes, and cultured cream.',
    category: 'Signature Plates',
    image: IMAGES.chickenHandi,
    alt: 'Heirloom tomato chicken handi simmering in a matte dark clay pot with warm naan',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-ribeye',
    title: 'Chargrilled Herb Ribeye',
    caption:
      'Prime sliced ribeye finished with rosemary garlic butter, truffle potato purée, and cracked peppercorn jus.',
    category: 'Signature Plates',
    image: IMAGES.ribeyeSteak,
    alt: 'Chargrilled herb ribeye steak sliced beside silky truffle potato puree',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-lentil-veloute',
    title: 'Smoked Lentil Velouté',
    caption:
      'Warm spiced red lentil soup drizzled with browned garlic butter and served with toasted sourdough.',
    category: 'Signature Plates',
    image: IMAGES.lentilVeloute,
    alt: 'Smoked red lentil and cumin veloute soup with toasted sourdough slice',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-chocolate-torte',
    title: 'Sea Salt Chocolate Torte',
    caption:
      'Dense dark ganache slice dusted with smoked cocoa nibs alongside roasted hazelnut gelato.',
    category: 'Signature Plates',
    image: IMAGES.chocolateTorte,
    alt: 'Dark sea salt chocolate torte with hazelnut gelato on charcoal stoneware',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-saffron-spritz',
    title: 'Saffron Citrus Spritz',
    caption:
      'Cold-pressed blood orange, steeped saffron syrup, fresh rosemary, and crisp mineral fizz at the bar.',
    category: 'Details',
    image: IMAGES.saffronSpritz,
    alt: 'Amber saffron citrus spritz in a crystal highball glass with rosemary sprig',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-kashmiri-chai',
    title: 'Cardamom Kashmiri Tea',
    caption:
      'Slow-whisked pink noon chai poured warm with green cardamom, crushed pistachios, and almond slivers.',
    category: 'Details',
    image: IMAGES.kashmiriChai,
    alt: 'Hot Kashmiri cardamom tea garnished with crushed pistachios beside a brass candleholder',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-table-light',
    title: 'Stone & Candlelight',
    caption:
      'Natural tapers and minimalist stoneware set along the evening window line.',
    category: 'Interiors',
    image: IMAGES.heroDiningRoom,
    alt: 'Close view of candlelit linen table setting against textured charcoal stone wall',
    objectPosition: '15% 75%',
    aspectClass: 'aspect-[4/3]',
  },
];

export function formatPrice(amount: number): string {
  return `${BUSINESS.currency} ${amount.toLocaleString('en-PK')}`;
}
