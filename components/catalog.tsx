/* ------------------------------------------------------------------ */
/* Categories                                                          */
/* ------------------------------------------------------------------ */
export type Category = {
  id: string;
  nameFr: string;
  nameAr: string;
  count: number;
  image: string;
};

export const CATEGORIES: Category[] = [
  { id: "robinetterie", nameFr: "Robinetterie", nameAr: "حنفيات", count: 124, image: "/products/faucet-chrome.jpg" },
  { id: "chauffe-eau", nameFr: "Chauffe-eau", nameAr: "سخّانات المياه", count: 38, image: "/categories/chauffe-eau.jpg" },
  { id: "sanitaire", nameFr: "Sanitaire & WC", nameAr: "أدوات صحية ومراحيض", count: 96, image: "/products/bathroom-1.jpg" },
  { id: "douche", nameFr: "Douche & Bain", nameAr: "دش وحمّام", count: 72, image: "/products/bathroom-2.jpg" },
  { id: "tuyauterie", nameFr: "Tuyauterie & Raccords", nameAr: "أنابيب ووصلات", count: 210, image: "/products/pipes.jpg" },
  { id: "evacuation", nameFr: "Évacuation", nameAr: "تصريف المياه", count: 54, image: "/categories/evacuation.jpg" },
  { id: "outillage", nameFr: "Outillage", nameAr: "أدوات وعدّة", count: 180, image: "/products/tools.jpg" },
  { id: "pieces", nameFr: "Pièces détachées", nameAr: "قطع غيار", count: 320, image: "/categories/pieces.jpg" },
];

/* ------------------------------------------------------------------ */
/* Products                                                            */
/* ------------------------------------------------------------------ */
export type Product = {
  id: number;
  nameFr: string;
  nameAr: string;
  brand: string;
  price: number;
  oldPrice?: number;
  image: string;
  badge?: "promo" | "new";
  rating: number;
  reviews: number;
  categoryId: string;
};

export const PRODUCTS: Product[] = [
  {
    id: 1,
    nameFr: "Mitigeur cuisine inox",
    nameAr: "خلّاط مطبخ ستانلس",
    brand: "Grohe",
    price: 8900,
    oldPrice: 12700,
    image: "/products/faucet-kitchen.jpg",
    badge: "promo",
    rating: 4.8,
    reviews: 312,
    categoryId: "robinetterie",
  },
  {
    id: 2,
    nameFr: "Mélangeur bain-douche chromé",
    nameAr: "خلّاط بانيو ودش كروم",
    brand: "Hansgrohe",
    price: 6400,
    image: "/products/faucet-chrome.jpg",
    rating: 4.7,
    reviews: 188,
    categoryId: "robinetterie",
  },
  {
    id: 3,
    nameFr: "Mitigeur lavabo or brossé",
    nameAr: "خلّاط مغسلة ذهبي مصقول",
    brand: "Jacob Delafon",
    price: 11500,
    image: "/products/faucet-gold.jpg",
    badge: "new",
    rating: 4.9,
    reviews: 64,
    categoryId: "robinetterie",
  },
  {
    id: 4,
    nameFr: "Robinet laiton classique",
    nameAr: "حنفية نحاسية كلاسيكية",
    brand: "Roca",
    price: 5200,
    oldPrice: 6900,
    image: "/products/faucet-brass.jpg",
    badge: "promo",
    rating: 4.6,
    reviews: 142,
    categoryId: "robinetterie",
  },
  {
    id: 5,
    nameFr: "Perceuse visseuse 18V",
    nameAr: "مثقاب لاسلكي 18 فولت",
    brand: "Bosch",
    price: 18900,
    oldPrice: 23500,
    image: "/products/drill.jpg",
    badge: "promo",
    rating: 4.8,
    reviews: 540,
    categoryId: "outillage",
  },
  {
    id: 6,
    nameFr: "Coffret 32 embouts de vissage",
    nameAr: "علبة 32 رأس تربيط",
    brand: "Total",
    price: 2400,
    image: "/products/bits.jpg",
    rating: 4.5,
    reviews: 97,
    categoryId: "outillage",
  },
  {
    id: 7,
    nameFr: "Jeu de pinces de plombier",
    nameAr: "طقم كماشات سباكة",
    brand: "Crown",
    price: 3800,
    image: "/products/tools.jpg",
    badge: "new",
    rating: 4.7,
    reviews: 73,
    categoryId: "outillage",
  },
  {
    id: 8,
    nameFr: "Pack salle de bain complet",
    nameAr: "طقم حمّام كامل",
    brand: "Roca",
    price: 64900,
    oldPrice: 78000,
    image: "/products/bathroom-1.jpg",
    badge: "promo",
    rating: 4.9,
    reviews: 41,
    categoryId: "sanitaire",
  },
  {
    id: 9,
    nameFr: "Ensemble baignoire îlot",
    nameAr: "طقم بانيو حر",
    brand: "Jacob Delafon",
    price: 89900,
    image: "/products/bathroom-2.jpg",
    badge: "new",
    rating: 4.8,
    reviews: 23,
    categoryId: "douche",
  },
  {
    id: 10,
    nameFr: "Meuble vasque + miroir",
    nameAr: "خزانة مغسلة + مرآة",
    brand: "Geberit",
    price: 34500,
    oldPrice: 39900,
    image: "/products/bathroom-dark.jpg",
    badge: "promo",
    rating: 4.7,
    reviews: 58,
    categoryId: "sanitaire",
  },
  {
    id: 11,
    nameFr: "Kit tuyauterie multicouche",
    nameAr: "طقم أنابيب متعدد الطبقات",
    brand: "Wavin",
    price: 7600,
    image: "/products/pipes.jpg",
    rating: 4.6,
    reviews: 131,
    categoryId: "tuyauterie",
  },
  {
    id: 12,
    nameFr: "Colonne de douche thermostatique",
    nameAr: "عمود دش حراري",
    brand: "Hansgrohe",
    price: 21900,
    oldPrice: 26500,
    image: "/products/faucet-chrome.jpg",
    badge: "promo",
    rating: 4.8,
    reviews: 88,
    categoryId: "douche",
  },
];

/* Curated rails */
export const promoProducts: Product[] = PRODUCTS.filter((p) => p.oldPrice != null);
export const bestSellers: Product[] = [...PRODUCTS]
  .sort((a, b) => b.reviews - a.reviews)
  .slice(0, 8);

export function discountPercent(p: Product): number | null {
  if (!p.oldPrice) return null;
  return Math.round((1 - p.price / p.oldPrice) * 100);
}

/** Localized product name. */
export function productName(p: Product, lang: string): string {
  return lang === "ar" ? p.nameAr : p.nameFr;
}

/** Group thousands with spaces; keep the whole price LTR even inside RTL. */
export function formatPrice(amount: number, lang: string, currency: string): string {
  const grouped = amount.toLocaleString("en-US").replace(/,/g, " ");
  const text = `${grouped} ${currency}`;
  return lang === "ar" ? `⁦${text}⁩` : text;
}

/* ------------------------------------------------------------------ */
/* Brands                                                              */
/* ------------------------------------------------------------------ */
/** A brand. Drop an official logo file at `public/brands/<slug>.svg` (or .png)
 *  and set `logo` to that path to show the real logo instead of the name. */
export type Brand = { name: string; slug: string; logo?: string };

export const BRANDS: Brand[] = [
  { name: "Grohe", slug: "grohe" },
  { name: "Geberit", slug: "geberit" },
  { name: "Hansgrohe", slug: "hansgrohe" },
  { name: "Roca", slug: "roca" },
  { name: "Jacob Delafon", slug: "jacob-delafon" },
  { name: "Ariston", slug: "ariston" },
  { name: "Atlantic", slug: "atlantic" },
  { name: "Wavin", slug: "wavin" },
  { name: "Nicoll", slug: "nicoll" },
  { name: "Teka", slug: "teka" },
  { name: "Somatherm", slug: "somatherm" },
  { name: "Chaffoteaux", slug: "chaffoteaux" },
];
