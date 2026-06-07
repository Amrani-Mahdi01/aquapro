"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type Lang = "fr" | "ar";

type Slide = {
  alt: string;
  eyebrow: string;
  title: string;
  highlight: string;
  subtitle: string;
  primary: string;
  secondary: string;
  tag: string;
};

/**
 * Wrap numbers / Latin fragments so they keep their natural left-to-right order
 * when embedded inside right-to-left (Arabic) text. Uses Unicode isolates
 * (LRI … PDI) so prices, percentages and phone numbers don't get reordered.
 */
const LRI = "⁦"; // Left-to-Right Isolate
const PDI = "⁩"; // Pop Directional Isolate
const ltr = (s: string) => `${LRI}${s}${PDI}`;

const fr = {
  brandSubline: "Plomberie · Sanitaire",
  utility: {
    delivery: "Livraison rapide partout en Algérie —",
    deliveryHighlight: "58 wilayas",
    tracking: "Suivi de commande",
    help: "Aide",
    phone: "0560 00 00 00",
  },
  search: {
    placeholder: "Rechercher un robinet, chauffe-eau, tuyau…",
    button: "Rechercher",
    mobilePlaceholder: "Rechercher…",
    title: "Rechercher",
    popular: "Recherches populaires",
    popularItems: [
      "Robinet mitigeur",
      "Chauffe-eau",
      "Tuyau PVC",
      "WC complet",
      "Flexible douche",
    ],
    close: "Fermer",
    noResults: "Tapez pour rechercher dans la boutique",
  },
  cart: {
    title: "Mon panier",
    empty: "Votre panier est vide",
    emptyNote: "Ajoutez des produits pour les retrouver ici.",
    emptyCta: "Découvrir la boutique",
    subtotal: "Sous-total",
    shipping: "Livraison",
    shippingNote: "Calculée à la commande",
    checkout: "Commander",
    continue: "Continuer mes achats",
    remove: "Retirer",
    currency: "DA",
  },
  product: {
    addToCart: "Ajouter au panier",
    new: "Nouveau",
    promo: "Promo",
  },
  sections: {
    categoriesTitle: "Achetez par rayon",
    categoriesSubtitle: "Trouvez rapidement le bon produit.",
    viewAll: "Voir tout",
    promosTitle: "Promotions du moment",
    promosSubtitle: "Profitez-en avant la fin du stock.",
    bestTitle: "Meilleures ventes",
    bestSubtitle: "Les produits préférés de nos clients.",
    brandsTitle: "Nos marques",
    brandsSubtitle: "Des marques de confiance, garanties d'origine.",
    spotlightSanitaireKicker: "Sanitaire & salle de bain",
    spotlightSanitaireTitle: "Composez la salle de bain de vos rêves",
    spotlightSanitaireCta: "Découvrir le rayon",
    spotlightOutilsKicker: "Outillage professionnel",
    spotlightOutilsTitle: "Les outils des vrais pros, au meilleur prix",
    spotlightOutilsCta: "Voir l'outillage",
    newsletterTitle: "Restez informé de nos offres",
    newsletterSubtitle:
      "Promos, nouveautés et conseils plomberie, directement dans votre boîte mail.",
    newsletterPlaceholder: "Votre adresse e-mail",
    newsletterButton: "S'inscrire",
    newsletterConsent: "Pas de spam. Désinscription en un clic.",
  },
  footer: {
    about:
      "AquaPro, la référence de la plomberie et du sanitaire en Algérie. Des produits de qualité professionnelle livrés dans les 58 wilayas, payables à la livraison.",
    shopTitle: "Boutique",
    helpTitle: "Aide & infos",
    contactTitle: "Contact",
    promotions: "Promotions",
    helpLinks: [
      "Suivi de commande",
      "Livraison & retours",
      "Paiement à la livraison",
      "Garantie & SAV",
      "FAQ",
    ],
    address: "Alger, Algérie",
    hours: "Sam – Jeu : 9h – 18h",
    email: "contact@aquapro.dz",
    benefits: [
      "Livraison 58 wilayas",
      "Paiement à la livraison",
      "Produits garantis",
      "Support expert",
    ],
    paymentTitle: "Paiement à la livraison accepté",
    rights: "Tous droits réservés.",
    madeIn: "Conçu avec soin en Algérie",
    social: ["WhatsApp", "Telegram", "Threads"],
  },
  actions: {
    favoris: "Favoris",
    cartLabel: "Panier",
    cartTotal: "12 400 DA",
  },
  nav: {
    all: "Tous les rayons",
    promotions: "Promotions",
    sections: "Nos rayons",
    categories: [
      "Robinetterie",
      "Tuyauterie & Raccords",
      "Chauffe-eau",
      "Sanitaire & WC",
      "Douche & Bain",
      "Évacuation",
      "Outillage",
      "Pièces détachées",
    ],
  },
  menu: { open: "Ouvrir le menu", close: "Fermer le menu" },
  slider: {
    prev: "Précédent",
    next: "Suivant",
    goTo: "Aller à la diapositive",
  },
  slides: [
    {
      alt: "Robinet mitigeur chromé en gros plan",
      eyebrow: "Robinetterie & Mitigeurs",
      title: "Des robinets qui durent,",
      highlight: "à prix juste",
      subtitle:
        "Mitigeurs, mélangeurs et robinets de qualité professionnelle pour la cuisine et la salle de bain.",
      primary: "Découvrir la robinetterie",
      secondary: "Voir les promos",
      tag: "Dès 2 500 DA",
    },
    {
      alt: "Salle de bain moderne en pierre grise",
      eyebrow: "Sanitaire & Salle de bain",
      title: "Votre salle de bain,",
      highlight: "du sol au plafond",
      subtitle:
        "WC, lavabos, vasques, douches et baignoires. Tout l'équipement pour une salle de bain moderne et durable.",
      primary: "Explorer le sanitaire",
      secondary: "Nos nouveautés",
      tag: "-30% cette semaine",
    },
    {
      alt: "Tuyauterie et raccords industriels",
      eyebrow: "Tuyauterie & Matériel pro",
      title: "Le matériel des pros,",
      highlight: "livré sur chantier",
      subtitle:
        "Tubes PVC et cuivre, raccords, vannes et outillage. Stock professionnel livré dans les 58 wilayas.",
      primary: "Catalogue professionnel",
      secondary: "Demander un devis",
      tag: "Prix dégressifs",
    },
  ] as Slide[],
};

export type Dict = typeof fr;

const ar: Dict = {
  brandSubline: "سباكة · أدوات صحية",
  utility: {
    delivery: "توصيل سريع لكل أنحاء الجزائر —",
    deliveryHighlight: `${ltr("58")} ولاية`,
    tracking: "تتبع الطلب",
    help: "المساعدة",
    phone: ltr("0560 00 00 00"),
  },
  search: {
    placeholder: "ابحث عن حنفية، سخّان، أنبوب…",
    button: "بحث",
    mobilePlaceholder: "ابحث…",
    title: "بحث",
    popular: "الأكثر بحثاً",
    popularItems: [
      "حنفية خلّاط",
      "سخّان مياه",
      "أنبوب PVC",
      "مرحاض كامل",
      "خرطوم دش",
    ],
    close: "إغلاق",
    noResults: "اكتب للبحث في المتجر",
  },
  cart: {
    title: "سلة المشتريات",
    empty: "سلّتك فارغة",
    emptyNote: "أضف منتجات لتجدها هنا.",
    emptyCta: "اكتشف المتجر",
    subtotal: "المجموع الفرعي",
    shipping: "التوصيل",
    shippingNote: "يُحتسب عند الطلب",
    checkout: "إتمام الطلب",
    continue: "متابعة التسوق",
    remove: "إزالة",
    currency: "دج",
  },
  product: {
    addToCart: "أضِف إلى السلة",
    new: "جديد",
    promo: "تخفيض",
  },
  sections: {
    categoriesTitle: "تسوّق حسب القسم",
    categoriesSubtitle: "اعثر بسرعة على المنتج المناسب.",
    viewAll: "عرض الكل",
    promosTitle: "تخفيضات اللحظة",
    promosSubtitle: "اغتنمها قبل نفاد المخزون.",
    bestTitle: "الأكثر مبيعاً",
    bestSubtitle: "المنتجات المفضّلة لدى زبائننا.",
    brandsTitle: "علاماتنا التجارية",
    brandsSubtitle: "علامات موثوقة بضمان الأصل.",
    spotlightSanitaireKicker: "الأدوات الصحية والحمّام",
    spotlightSanitaireTitle: "صمّم حمّام أحلامك",
    spotlightSanitaireCta: "اكتشف القسم",
    spotlightOutilsKicker: "أدوات احترافية",
    spotlightOutilsTitle: "أدوات المحترفين بأفضل سعر",
    spotlightOutilsCta: "شاهد الأدوات",
    newsletterTitle: "ابقَ على اطّلاع بعروضنا",
    newsletterSubtitle: "تخفيضات، جديد، ونصائح سباكة مباشرة إلى بريدك.",
    newsletterPlaceholder: "بريدك الإلكتروني",
    newsletterButton: "اشترك",
    newsletterConsent: "بدون إزعاج. إلغاء الاشتراك بنقرة واحدة.",
  },
  footer: {
    about: `أكوابرو، المرجع في السباكة والأدوات الصحية في الجزائر. منتجات بجودة احترافية تُوصَّل إلى ${ltr(
      "58",
    )} ولاية، مع الدفع عند الاستلام.`,
    shopTitle: "المتجر",
    helpTitle: "مساعدة ومعلومات",
    contactTitle: "اتصل بنا",
    promotions: "تخفيضات",
    helpLinks: [
      "تتبّع الطلب",
      "التوصيل والإرجاع",
      "الدفع عند الاستلام",
      "الضمان وخدمة ما بعد البيع",
      "الأسئلة الشائعة",
    ],
    address: "الجزائر العاصمة، الجزائر",
    hours: "السبت – الخميس: 9 – 18",
    email: "contact@aquapro.dz",
    benefits: [
      `توصيل ${ltr("58")} ولاية`,
      "الدفع عند الاستلام",
      "منتجات مضمونة",
      "دعم متخصّص",
    ],
    paymentTitle: "الدفع عند الاستلام متاح",
    rights: "جميع الحقوق محفوظة.",
    madeIn: "صُنع بعناية في الجزائر",
    social: ["واتساب", "تيليغرام", "ثريدز"],
  },
  actions: {
    favoris: "المفضّلة",
    cartLabel: "السلة",
    cartTotal: `${ltr("12 400")} دج`,
  },
  nav: {
    all: "كل الأقسام",
    promotions: "تخفيضات",
    sections: "أقسامنا",
    categories: [
      "حنفيات",
      "أنابيب ووصلات",
      "سخّانات المياه",
      "أدوات صحية ومراحيض",
      "دش وحمّام",
      "تصريف المياه",
      "أدوات وعدّة",
      "قطع غيار",
    ],
  },
  menu: { open: "فتح القائمة", close: "إغلاق القائمة" },
  slider: {
    prev: "السابق",
    next: "التالي",
    goTo: "الانتقال إلى الشريحة",
  },
  slides: [
    {
      alt: "حنفية خلّاط كرومية عن قرب",
      eyebrow: "حنفيات وخلّاطات",
      title: "حنفيات تدوم طويلاً،",
      highlight: "بسعر مناسب",
      subtitle: "خلّاطات وحنفيات بجودة احترافية للمطبخ والحمّام.",
      primary: "اكتشف الحنفيات",
      secondary: "شاهد العروض",
      tag: `ابتداءً من ${ltr("2 500")} دج`,
    },
    {
      alt: "حمّام عصري بحجر رمادي",
      eyebrow: "الأدوات الصحية والحمّام",
      title: "حمّامك،",
      highlight: "من الأرض إلى السقف",
      subtitle:
        "مراحيض، مغاسل، أحواض، دش وأحواض استحمام. كل التجهيزات لحمّام عصري ومتين.",
      primary: "استكشف الأدوات الصحية",
      secondary: "أحدث المنتجات",
      tag: `${ltr("-30%")} هذا الأسبوع`,
    },
    {
      alt: "أنابيب ووصلات صناعية",
      eyebrow: "أنابيب ومعدات احترافية",
      title: "معدات المحترفين،",
      highlight: "تُوصَّل إلى الورشة",
      subtitle: `أنابيب PVC ونحاس، وصلات، صمامات وأدوات. مخزون احترافي يُوصَّل إلى ${ltr(
        "58"
      )} ولاية.`,
      primary: "كتالوج المحترفين",
      secondary: "اطلب عرض سعر",
      tag: "أسعار تنازلية",
    },
  ],
};

const dictionaries: Record<Lang, Dict> = { fr, ar };

type I18nValue = {
  lang: Lang;
  dir: "ltr" | "rtl";
  t: Dict;
  setLang: (l: Lang) => void;
};

const I18nContext = createContext<I18nValue>({
  lang: "fr",
  dir: "ltr",
  t: fr,
  setLang: () => {},
});

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("fr");

  // Restore saved choice once mounted
  useEffect(() => {
    const saved = localStorage.getItem("lang");
    if (saved === "ar" || saved === "fr") setLang(saved);
  }, []);

  // Reflect language + direction on <html>
  useEffect(() => {
    const dir = lang === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    localStorage.setItem("lang", lang);
  }, [lang]);

  const value: I18nValue = {
    lang,
    dir: lang === "ar" ? "rtl" : "ltr",
    t: dictionaries[lang],
    setLang,
  };

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export const useI18n = () => useContext(I18nContext);
