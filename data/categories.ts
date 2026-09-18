import { Category } from "@/types";

export const categories: Category[] = [
  {
    id: "1",
    slug: "home",
    name: "Home",
    image: "/categories/home.jpg",
    description: "Lighting, textiles, and objects for rooms that feel settled.",
    productCount: 0,
  },
  {
    id: "2",
    slug: "kitchen-dining",
    name: "Kitchen + Dining",
    image: "/categories/kitchen-dining.jpg",
    description: "Tableware, drinkware, and pieces made for gathering.",
    productCount: 0,
  },
  {
    id: "3",
    slug: "everyday",
    name: "Everyday",
    image: "/categories/everyday.jpg",
    description: "Personal accessories and small tools for the daily circuit.",
    productCount: 0,
  },
  {
    id: "4",
    slug: "travel",
    name: "Travel",
    image: "/categories/travel.jpg",
    description: "Bags and carry pieces for weekends and longer stretches away.",
    productCount: 0,
  },
  {
    id: "5",
    slug: "outdoor-weekend",
    name: "Outdoor + Weekend",
    image: "/categories/outdoor-weekend.jpg",
    description: "Picnic, leisure, and easy outdoor living.",
    productCount: 0,
  },
  {
    id: "6",
    slug: "apparel-accessories",
    name: "Apparel + Accessories",
    image: "/categories/apparel.jpg",
    description: "Seasonal layers and finishing pieces.",
    productCount: 0,
  },
  {
    id: "7",
    slug: "wellness",
    name: "Wellness",
    image: "/categories/wellness.jpg",
    description: "Recovery, ritual, and quiet personal care.",
    productCount: 0,
  },
  {
    id: "8",
    slug: "tech-workspace",
    name: "Tech + Workspace",
    image: "/categories/tech-workspace.jpg",
    description: "Practical tools for the desk and the charge cycle.",
    productCount: 0,
  },
  {
    id: "9",
    slug: "gifts",
    name: "Gifts",
    image: "/categories/gifts.jpg",
    description: "Thoughtful pieces ready to wrap and give.",
    productCount: 0,
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}
