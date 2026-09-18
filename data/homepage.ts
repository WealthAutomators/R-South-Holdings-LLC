import { Feature, HeroSlide, PromoBanner } from "@/types";

export const heroSlides: HeroSlide[] = [
  {
    id: "1",
    image: "/hero/hero-campaign.jpg",
    headline: "The house, in good order.",
    description:
      "Objects for rooms, tables, and the week between — chosen to be used, not displayed.",
    ctaText: "Shop the Collection",
    ctaLink: "/shop",
    secondaryCtaText: "The South Edit",
    secondaryCtaLink: "/shop?collection=south-edit",
  },
];

export const brandIntro = {
  eyebrow: "R South Holdings LLC",
  title: "A quieter kind of store.",
  description:
    "We gather contemporary pieces for the home, the table, and the everyday — well-made, reasonably priced, and meant to last through ordinary weeks. Nothing extra. Nothing loud.",
};

export const features: Feature[] = [
  {
    id: "1",
    icon: "truck",
    title: "Considered Shipping",
    description: "Free standard shipping on orders over $75 within the contiguous United States.",
  },
  {
    id: "2",
    icon: "shield",
    title: "Secure Checkout",
    description: "A straightforward checkout with encrypted payment details.",
  },
  {
    id: "3",
    icon: "rotate",
    title: "30-Day Returns",
    description: "Unused items may be returned within 30 days of delivery.",
  },
  {
    id: "4",
    icon: "headphones",
    title: "Direct Support",
    description: "Questions about an order? Write to us and we will reply.",
  },
  {
    id: "5",
    icon: "star",
    title: "Edited Selection",
    description: "A tighter catalog — fewer things, chosen with more care.",
  },
];

export const dealsEndTime = new Date(Date.now() + 1000 * 60 * 60 * 18).toISOString();

export const homepageDealsSlugs = [
  "chevron-table-lamp",
  "glass-reed-diffuser",
  "pour-over-coffee-set",
  "mustard-travel-backpack",
  "bath-soap-set",
  "wood-wick-jar-candle",
] as const;

export const homepageBestsellerSlugs = [
  "speckled-ceramic-mug",
  "canvas-weekender",
  "cream-knit-throw",
  "slim-leather-wallet",
  "teal-yoga-mat",
  "portable-bluetooth-speaker",
  "stemmed-wine-glass",
  "black-coffee-tumbler",
] as const;

export const homepageFeaturedSlugs = [
  "celadon-ceramic-vase",
  "chevron-table-lamp",
  "speckled-ceramic-mug",
  "canvas-weekender",
  "cream-knit-throw",
  "matte-black-teapot",
  "leather-messenger-bag",
  "tripod-floor-lamp",
  "olive-felt-hat",
  "staunton-chess-set",
] as const;

export const homepageNewArrivalSlugs = [
  "round-hanging-mirror",
  "tripod-floor-lamp",
  "covered-porcelain-tureen",
  "travel-notebook",
  "olive-felt-hat",
  "striped-indoor-hammock",
  "desktop-charging-hub",
  "staunton-chess-set",
] as const;

export const southEditSlugs = [
  "celadon-ceramic-vase",
  "cream-knit-throw",
  "wood-wick-jar-candle",
  "speckled-ceramic-mug",
  "matte-black-teapot",
  "slim-leather-wallet",
  "brass-buckle-belt",
  "canvas-weekender",
] as const;

export const homeEntertainingSlugs = [
  "celadon-fluted-plate",
  "stemmed-wine-glass",
  "covered-porcelain-tureen",
  "pour-over-coffee-set",
  "milk-glass-shakers",
  "glass-bud-vase-set",
] as const;

export const everydayAwaySlugs = [
  "canvas-weekender",
  "black-coffee-tumbler",
  "leather-messenger-bag",
  "travel-notebook",
  "mustard-travel-backpack",
  "gooseneck-desk-lamp",
] as const;

export const promotionalBanner: PromoBanner = {
  id: "1",
  title: "Set the table. Then sit down.",
  description:
    "New pieces for the kitchen and the dining room — quiet forms, everyday use, no special occasion required.",
  buttonText: "Shop Kitchen + Dining",
  buttonLink: "/categories/kitchen-dining",
  image: "/banners/promo.jpg",
};

export const aboutSection = {
  title: "Edited for how people actually live.",
  description:
    "R South Holdings LLC is a contemporary lifestyle shop. We look for objects that earn their place: a mug used every morning, a bag that takes the weekend, a lamp that makes a room feel finished. The catalog is small on purpose.",
  checklist: [
    "Home, table, and everyday carry in one place",
    "Materials and forms you can live with",
    "Straightforward shipping and returns",
    "A selection that stays considered, not crowded",
  ],
  buttonText: "Read Our Approach",
  buttonLink: "/about",
  image: "/banners/about.jpg",
};

export const featuredCollection = {
  title: "Featured Collection",
  description: "A current reading of the house — lighting, tableware, and pieces to carry.",
  bannerImage: "/banners/featured.jpg",
  categorySlug: "home",
};

export const southEdit = {
  eyebrow: "Signature collection",
  title: "The South Edit",
  description:
    "A short list. The pieces we would put in a well-kept house this season — useful, quiet, and finished.",
  image: "/banners/campaign.jpg",
};

export const editorialShowcase = {
  eyebrow: "Objects for Everyday Living",
  title: "Made to be reached for.",
  description:
    "Not display pieces. The mug, the throw, the lamp that stays on through the evening.",
  ctaText: "Shop Home",
  ctaLink: "/categories/home",
  image: "/banners/editorial-home.jpg",
};

export const homeEntertaining = {
  eyebrow: "Home, Gathered",
  title: "Home + Entertaining",
  description: "Plates, glasses, and serving pieces for the table you already have.",
  ctaText: "Shop the Table",
  ctaLink: "/categories/kitchen-dining",
  image: "/banners/promo.jpg",
};

export const everydayAway = {
  eyebrow: "Work + Away",
  title: "Everyday + Away",
  description: "Bags, notebooks, and small tools for the commute and the weekend trip.",
  ctaText: "Shop Travel",
  ctaLink: "/categories/travel",
  image: "/banners/editorial-work.jpg",
};

export const lifestyleCampaign = {
  eyebrow: "Made for the Weekend",
  title: "Leave the house, then come back to it.",
  description:
    "Picnic things, a thermos, a hammock — the softer hours of the week, without turning the store into an outfitter.",
  ctaText: "Shop Outdoor + Weekend",
  ctaLink: "/categories/outdoor-weekend",
  image: "/banners/editorial-weekend.jpg",
};

export const bestSellerTabs = [
  { label: "All", slug: "all" },
  { label: "Home", slug: "home" },
  { label: "Kitchen + Dining", slug: "kitchen-dining" },
  { label: "Everyday", slug: "everyday" },
  { label: "Travel", slug: "travel" },
];

export const newsletter = {
  title: "Notes from the shop",
  description: "New arrivals and the occasional edit. No noise.",
  placeholder: "Email address",
  buttonText: "Subscribe",
};

export const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
];
