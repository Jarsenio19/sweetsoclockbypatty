
import { v4 as uuidv4 } from "uuid";

// ===============================
// LOGO
// ===============================

import LogoImage from "../assets/SweetOclockLogo.png";

export const logoData = {
  image: LogoImage,
  alt: "Sweet O'Clock Logo",
};

// ===============================
// BANNER
// ===============================

export const bannerData = [
  "Get a head start on holiday gifting! Save 20% sitewide through 11/16. No code needed. Excludes corporate gifts.",
  "NEW! Limited-Edition Fall Flavors | Shop Now",
  "Free Standard Shipping on Orders $25+",
];

// ===============================
// HERO
// ===============================

import HeroImage from "../assets/Cookies.png";

export const heroData = [
  {
    id: "hero-1",
    image: HeroImage,
    alt: "Cookies",
    subtitle: "LIMITED-EDITION",
    title: "OG Cookies Chip, Last Call",
    description:
      "Bite into the bright, creamy flavor before this seasonal cookie is gone for good.",
    buttonText: "Shop Now",
  },
];

// ===============================
// CARDS
// ===============================

import Design1 from "../assets/Card/Design1.png";
import Design2 from "../assets/Card/Design2.png";
import Design3 from "../assets/Card/Design3.png";
import Design4 from "../assets/Card/Design4.png";
import Design5 from "../assets/Card/Design5.png";

export const cards = [
  {
    id: uuidv4(),
    image: Design1,
    title: "Premium Baskets",
    subtitle: "Our Signature Cookies",
    className: "cards-1",
  },
  {
    id: uuidv4(),
    image: Design2,
    title: "Limited Edition",
    subtitle: "SEASONAL MUST-HAVES",
  },
  {
    id: uuidv4(),
    image: Design3,
    title: "Premium Baskets",
    subtitle: "GIVE THE GIFT OF SWEETS",
  },
  {
    id: uuidv4(),
    image: Design4,
    title: "Bakery",
    subtitle: "EXPLORE OUR BAKERY",
  },
  {
    id: uuidv4(),
    image: Design5,
    title: "Sweet O'clock Market",
    subtitle: "BRANDED MERCH",
  },
];

// ===============================
// DROPDOWN DATA
// ===============================

export const dropdownData = {
  shop: {
    columns: [
      {
        title: "SHOP BY PRODUCT",
        links: [
          "Cookies",
          "Bakery",
          "Limited Edition",
          "Merch",
          "Shop All",
        ],
      },
      {
        title: "SHOP GIFTING",
        links: [
          "Baskets",
          "Gift Sets",
          "Party Favors",
          "Corporate Gifting",
          "Events",
          "Shop All Gifts",
        ],
      },
    ],
  },

  cookies: {
    columns: [
      {
        title: "SHOP COOKIES",
        links: [
          "Chocolate Chip Cookies",
          "Classic Cookies",
          "Cookie Assortments",
          "Limited Edition",
          "Shop All Cookies",
        ],
      },
    ],
  },

  bakery: {
    columns: [
      {
        title: "SHOP BAKERY",
        links: [
          "Brownies",
          "Cakes",
          "Pastries",
          "Bakery Favorites",
          "Shop All Bakery",
        ],
      },
    ],
  },

  gifting: {
    columns: [
      {
        title: "SHOP GIFTS",
        links: [
          "Gift Baskets",
          "Gift Sets",
          "Cookie Gifts",
          "Party Favors",
          "Shop All Gifts",
        ],
      },
      {
        title: "SPECIAL OCCASIONS",
        links: [
          "Birthday Gifts",
          "Holiday Gifts",
          "Thank You Gifts",
          "Corporate Gifts",
        ],
      },
    ],
  },

  story: {
    columns: [
      {
        title: "OUR STORY",
        links: [
          "Baked Better",
        ],
      },
    ],
  },

  corporate: {
    columns: [
      {
        title: "CORPORATE GIFTING",
        links: [
          "Corporate Gift Boxes",
          "Custom Gifts",
          "Business Orders",
          "Bulk Orders",
        ],
      },
      {
        title: "BUSINESS SERVICES",
        links: [
          "Personalized Gifts",
          "Client Appreciation",
          "Employee Gifts",
          "Contact Us",
        ],
      },
    ],
  },
};

// ===============================
// NAVIGATION
// ===============================

export const navItems = [
  { label: "Shop", key: "shop" },
  { label: "Cookies", key: "cookies" },
  { label: "Bakery", key: "bakery" },
  { label: "Gifting", key: "gifting" },
  { label: "Our Story", key: "story", path: "/our-story" },
  { label: "Corporate Gifting", key: "corporate" },
];

// ===============================
// PRODUCT IMAGES
// ===============================

import Product1 from "../assets/Product/Product1.png";
import Product2 from "../assets/Product/Product2.png";
import Product3 from "../assets/Product/Product3.png";

// ===============================
// SHOP PRODUCTS
// ===============================

export const carouselCardsData = [
  {
    image: Product1,
    hoverImage: Product2,
    productType: "COOKIES",
    name: "Wedding Favors",
    price: "$45",
  },
  {
    image: Product2,
    hoverImage: Product3,
    productType: "COOKIES",
    name: "OG Chocolate Chip",
    price: "$18",
  },
  {
    image: Product3,
    hoverImage: Product1,
    productType: "COOKIES",
    name: "Double Chocolate Chip",
    price: "$15",
  },
  {
    image: Product1,
    hoverImage: Product3,
    productType: "COOKIES",
    name: "Sugar Cookies",
    price: "$20",
  },
  {
    image: Product2,
    hoverImage: Product1,
    productType: "COOKIES",
    name: "Red Velvet",
    price: "$22",
  },
  {
    image: Product3,
    hoverImage: Product2,
    productType: "COOKIES",
    name: "Peanut Butter",
    price: "$19",
  },
];

// ===============================
// SHOP FILTER OPTIONS
// ===============================

// PRODUCT LINE
export const categories = [
  "Bakery Items",
  "Cookies",
  "Gifting",
  "Merch",
];

// FLAVOR
export const flavors = [
  "Chocolate",
  "Vanilla",
  "Peanut Butter",
  "Sugar",
];

// DIETARY OPTIONS
export const dietaryOptions = [
  "Gluten Free",
  "Nut Free",
  "Vegan",
];

// BASKET OPTIONS
export const basketOptions = [
  "Cookies",
  "Brownies",
  "Assorted Treats",
];



// ===============================
// CHECKOUT DATA
// ===============================

export const checkoutData = {
  // COUNTRIES
  countries: [
    "United States",
    "Philippines",
    "Canada",
    "United Kingdom",
    "Australia",
  ],

  // PAYMENT METHODS
  paymentMethods: [
    {
      id: "card",
      name: "Credit card",
    },
    {
      id: "shop",
      name: "Shop Pay",
    },
    {
      id: "paypal",
      name: "PayPal",
    },
    {
      id: "google",
      name: "Google Pay",
    },
  ],

  // SHIPPING
  shipping: {
    price: 0,
    label: "Free",
  },

  // POLICIES
  policies: [
    "Refund policy",
    "Shipping policy",
    "Privacy policy",
    "Terms of service",
  ],

  // DEFAULT ADDRESS
  defaultAddress: {
    country: "United States",
    firstName: "",
    lastName: "",
    address: "",
    apartment: "",
    city: "",
    state: "",
    zip: "",
    phone: "",
  },
};

// ===============================
// OUR STORY SECTIONS
// ===============================

import StoryImage1 from "../assets/Cookies.png";
import StoryImage2 from "../assets/Card/Design1.png";
import StoryImage3 from "../assets/Card/Design2.png";
import StoryImage4 from "../assets/Card/Design3.png";

export const storySectionData = [
  {
    id: "story-1",
    subtitle: "WHAT SETS US APART",
    title: "The Bake Shop Way",
    description:
      "What makes our treats so deeply delicious? It's our commitment to uncompromising quality and bake-craft. We believe in nourishing the soul and delighting the world with exceptional taste experiences.",
    image: StoryImage1,
    imageAlt: "Freshly baked cookies",
  },
  {
    id: "story-2",
    subtitle: "OUR PASSION",
    title: "Baked With Love",
    description:
      "Every treat is made with passion, dedication, and attention to detail. We believe that the best moments are made sweeter with something delicious to share.",
    image: StoryImage2,
    imageAlt: "Our bakery creations",
  },
  {
    id: "story-3",
    subtitle: "OUR PROMISE",
    title: "Quality In Every Bite",
    description:
      "From selecting ingredients to perfecting every recipe, quality is at the heart of everything we do. Every bite is an experience worth remembering.",
    image: StoryImage3,
    imageAlt: "Our premium baked products",
  },
  {
    id: "story-4",
    subtitle: "MADE TO BE SHARED",
    title: "Sweet Moments Together",
    description:
      "Whether it's a celebration, a thoughtful gift, or an everyday treat, we create delicious moments that bring people closer together.",
    image: StoryImage4,
    imageAlt: "Sweet treats for sharing",
  },
];