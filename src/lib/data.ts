export interface Product {
  id: string;
  slug: string;
  name: string;
  price: number;
  category: string;
  colors: string[];
  image: string;
  thumbnails: string[];
  badge?: "New" | "Bestseller";
  description: string;
  material: string;
  dimensions: string;
}

export const CATEGORIES = [
  "All",
  "Canvas",
  "Leather",
  "Waxed Cotton",
  "Nylon",
  "Limited Edition",
];

export const COLORS = ["Espresso", "Cream", "Black", "Tan", "Olive"];

export const PRODUCTS: Product[] = [
  {
    id: "prod-1",
    slug: "everyday-canvas-tote",
    name: "The Everyday Canvas Tote",
    price: 45,
    category: "Canvas",
    colors: ["Cream"],
    image: "/images/cat_everyday.png",
    thumbnails: [
      "/images/cat_everyday.png",
      "/images/cat_everyday.png",
      "/images/cat_everyday.png",
      "/images/cat_everyday.png",
    ],
    badge: "Bestseller",
    description: "Our signature canvas tote, perfect for daily errands and light commuting. Features reinforced stitching and durable cotton straps.",
    material: "100% Heavyweight Cotton Canvas",
    dimensions: "15\" H x 14\" W x 4\" D",
  },
  {
    id: "prod-2",
    slug: "executive-leather-tote",
    name: "Executive Leather Tote",
    price: 120,
    category: "Leather",
    colors: ["Espresso"],
    image: "/images/cat_work.png",
    thumbnails: [
      "/images/cat_work.png",
      "/images/cat_work.png",
      "/images/cat_work.png",
      "/images/cat_work.png",
    ],
    description: "A premium leather tote designed for the modern professional. Includes a padded laptop compartment and secure zip closure.",
    material: "Full-grain Italian Leather",
    dimensions: "13\" H x 16\" W x 5\" D",
  },
  {
    id: "prod-3",
    slug: "weekender-waxed-cotton",
    name: "Weekender Waxed Cotton",
    price: 85,
    category: "Waxed Cotton",
    colors: ["Olive"],
    image: "/images/cat_travel.png",
    thumbnails: [
      "/images/cat_travel.png",
      "/images/cat_travel.png",
      "/images/cat_travel.png",
      "/images/cat_travel.png",
    ],
    badge: "New",
    description: "Weather-resistant and incredibly spacious. The perfect companion for short trips and weekend getaways.",
    material: "14oz Waxed Cotton Canvas",
    dimensions: "16\" H x 20\" W x 8\" D",
  },
  {
    id: "prod-4",
    slug: "minimalist-shopper",
    name: "Minimalist Shopper",
    price: 55,
    category: "Canvas",
    colors: ["Black"],
    image: "/images/cat_nylon.png",
    thumbnails: [
      "/images/cat_nylon.png",
      "/images/cat_nylon.png",
      "/images/cat_nylon.png",
      "/images/cat_nylon.png",
    ],
    description: "Sleek, unstructured design that folds flat when not in use. A stylish alternative to plastic bags.",
    material: "10oz Organic Cotton",
    dimensions: "17\" H x 15\" W",
  },
  {
    id: "prod-5",
    slug: "artisan-leather-bucket",
    name: "Artisan Leather Bucket",
    price: 135,
    category: "Leather",
    colors: ["Tan"],
    image: "/images/prod_artisan.png",
    thumbnails: [
      "/images/prod_artisan.png",
      "/images/prod_artisan.png",
      "/images/prod_artisan.png",
      "/images/prod_artisan.png",
    ],
    description: "A distinctive bucket silhouette with a secure drawstring closure. Hand-stitched detailing adds artisanal charm.",
    material: "Vegetable Tanned Leather",
    dimensions: "12\" H x 10\" W x 6\" D",
  },
  {
    id: "prod-6",
    slug: "foldable-travel-companion",
    name: "Foldable Travel Companion",
    price: 35,
    category: "Nylon",
    colors: ["Cream"],
    image: "/images/prod_foldable.png",
    thumbnails: [
      "/images/prod_foldable.png",
      "/images/prod_foldable.png",
      "/images/prod_foldable.png",
      "/images/prod_foldable.png",
    ],
    description: "Ultra-lightweight tote that packs down into its own internal pocket. Ideal for souvenirs and unexpected shopping trips.",
    material: "Ripstop Nylon",
    dimensions: "14\" H x 18\" W x 5\" D (Open)",
  },
  {
    id: "prod-7",
    slug: "heritage-work-tote",
    name: "Heritage Work Tote",
    price: 95,
    category: "Waxed Cotton",
    colors: ["Espresso"],
    image: "/images/cat_work.png",
    thumbnails: [
      "/images/cat_work.png",
      "/images/cat_work.png",
      "/images/cat_work.png",
      "/images/cat_work.png",
    ],
    badge: "Bestseller",
    description: "Rugged yet refined, featuring ample exterior pockets and a structured base for durability in any setting.",
    material: "18oz Waxed Canvas with Leather Accents",
    dimensions: "15\" H x 15\" W x 6\" D",
  },
  {
    id: "prod-8",
    slug: "limited-edition-monogram",
    name: "Limited Edition Monogram",
    price: 150,
    category: "Limited Edition",
    colors: ["Cream"],
    image: "/images/prod_monogram.png",
    thumbnails: [
      "/images/prod_monogram.png",
      "/images/prod_monogram.png",
      "/images/prod_monogram.png",
      "/images/prod_monogram.png",
    ],
    badge: "New",
    description: "An exclusive release featuring subtle, tonal monogramming and premium brass hardware.",
    material: "Coated Canvas with Brass Hardware",
    dimensions: "14\" H x 16\" W x 5.5\" D",
  },
];
