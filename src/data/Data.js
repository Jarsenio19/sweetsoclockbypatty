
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


import CookiesHero from "../assets/Hero/Landing.webp";
import CorporateGiftingHero from "../assets/Hero/CorporateGiftingHero.webp";

export const heroData = [
  {
    id: "hero-1",
    image: CookiesHero,
    alt: "Cookies",
    subtitle: "LIMITED-EDITION",
    title: "OG Cookies Chip, Last Call",
    description:
      "Bite into the bright, creamy flavor before this seasonal cookie is gone for good.",
    buttonText: "Shop Now",
  },
];

export const CorporateData = [
  {
    id: "corporate-hero",
    image: CorporateGiftingHero,
    alt: "Corporate gifting",
    subtitle: "CORPORATE GIFTING",
    title: "Group Gifting, Simplified.",
    description:
      "Great gifts should be memorable, delicious, and preferably involve cookies. Let people know you're thinking of them with a gift from Tate's.",
    buttonText: "Download Catalog",
  },
];


// ===============================
// CARDS
// ===============================

import Design1 from "../assets/Card/Design1.webp";
import Design2 from "../assets/Card/Design2.webp";
import Design3 from "../assets/Card/Design3.webp";
import Design4 from "../assets/Card/Design4.webp";
import Design5 from "../assets/Card/Design5.webp";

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
          { label: "Cookies", category: "cookies" },
          { label: "Bakery", category: "bakery" },
          { label: "Limited Edition", category: "limited-edition" },
          { label: "Merch", category: "merch" },
          { label: "Shop All", category: "all" },
        ],
      },
      {
        title: "SHOP GIFTING",
        links: [
          { label: "Baskets", category: "gifting" },
          { label: "Gift Sets", category: "gifting" },
          { label: "Party Favors", category: "Party-Favors" },
          { label: "Corporate Gifting", path: "/our-corporate-gifting" },
          { label: "Events", path: "/events" },
          { label: "Shop All Gifts", category: "gifting" },
        ],
      },
    ],
  },

  cookies: {
    columns: [
      {
        title: "SHOP COOKIES",
        links: [
          { label: "Chocolate Chip Cookies", category: "cookies" },
          { label: "Classic Cookies", category: "cookies" },
          { label: "Cookie Assortments", category: "cookies" },
          { label: "Limited Edition", category: "limited-edition" },
          { label: "Shop All Cookies", category: "cookies" },
        ],
      },
    ],
  },

  bakery: {
    columns: [
      {
        title: "SHOP BAKERY",
        links: [
          { label: "Brownies", category: "bakery" },
          { label: "Cakes", category: "bakery" },
          { label: "Pastries", category: "bakery" },
          { label: "Bakery Favorites", category: "bakery" },
          { label: "Shop All Bakery", category: "bakery" },
        ],
      },
    ],
  },
};

// ===============================
// NAVIGATION
// ===============================

export const navItems = [
  { label: "Shop", key: "shop", path: "/shop" },
  { label: "Cookies", key: "cookies", },
  { label: "Bakery", key: "bakery" },
  { label: "Gifting", key: "gifting" },
  { label: "Our Story", key: "story", path: "/our-story" },
  { label: "Corporate Gifting", key: "corporate", path: "/our-corporate-gifting" },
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

import OurStory from "../assets/Hero/OurStory.webp";
import TheWay from "../assets/OurStory/TheWay.webp";
import RealIngredients from "../assets/OurStory/RealIngredients.webp";
import CraftBaked from "../assets/OurStory/CraftBaked.webp";
import VisitPattys from "../assets/OurStory/VisitPattys.webp";



export const ourStoryData = [
  {
    id: "our-story-hero",
    image: OurStory,
    subtitle: "Where it all began",
    alt: "Our story",
    title: "Patty's Bake Shop",
    description:
      "Patty's Bake Shop is our beloved bakery located in Dasmarinas, Cavite that has a rich history and delicious treats. Voted Best Bakery in the Hamptons many times, it honors founder Patrese's legacy with a commitment to quality ingredients and exceptional baked goods.",
  },
];


export const storySectionData = [
  {
    subtitle: "WHAT SETS US APART",
    title: "The Bake Shop Way",
    description:
      "What makes our treats so deeply delicious? It's our commitment to uncompromising quality and bake-craft. We believe in nourishing the soul and delighting the world with exceptional taste experiences.",
    image: TheWay,
    imageAlt: "Freshly baked cookies",
  },
  {
    subtitle: "OUR PASSION",
    title: "Baked With Love",
    description:
      "Every treat is made with passion, dedication, and attention to detail. We believe that the best moments are made sweeter with something delicious to share.",
    image: RealIngredients,
    imageAlt: "Our bakery creations",
  },
  {
    subtitle: "OUR PROMISE",
    title: "Quality In Every Bite",
    description:
      "From selecting ingredients to perfecting every recipe, quality is at the heart of everything we do. Every bite is an experience worth remembering.",
    image: CraftBaked,
    imageAlt: "Our premium baked products",
  },
  {
    subtitle: "MADE TO BE SHARED",
    title: "Sweet Moments Together",
    description:
      "Whether it's a celebration, a thoughtful gift, or an everyday treat, we create delicious moments that bring people closer together.",
    image: VisitPattys,
    imageAlt: "Sweet treats for sharing",
  },
];




// ===============================
// CORPORATE GIFTING
// ===============================


import MultiRecipient from "../assets/Corporate/MultiRecipient.webp";
import BulkOrders from "../assets/Corporate/BulkOrders.webp";
import NoAddress from "../assets/Corporate/NoAddress.webp";


export const CorporateGiftingData = [
  {
    id: "multi-recipient",
    type: "standard",
    title: "Multi-Recipient",
    image: MultiRecipient,
    imageAlt: "Freshly baked cookies",
    description:
      "Thank clients, celebrate your team, and make every recipient feel appreciated. Choose a gift, add a note, upload your list, and pick a delivery date. We'll handle the rest.",
    buttonText: "Shop Now",
    path: "/gifts",
  },
  {
    id: "bulk-orders",
    type: "standard",
    title: "Bulk Orders",
    image: BulkOrders,
    imageAlt: "Cookie gift collection",
    description:
      "Weddings, showers, conferences, birthdays: if there's a crowd, there should be cookies. Order in bulk for favors, welcome bags, and dessert tables, delivered in time for the big day.",
    buttonText: "Shop Now",
    path: "/events",
  },
  {
    id: "e-gifting",
    type: "text",
    title: "No address? No problem.",
    description:
      "Skip the address hunt and send something sweet straight to their inbox. Our e-gifting makes holiday gifting easy. Select your gift, enter their email and you're good to go!",
    buttonText: "Find Cookies",
    path: "/e-gift",
  },
  {
    id: "gift-image",
    type: "image",
    image: NoAddress,
    imageAlt: "Tate's Bake Shop gift packaging",
  },
];


// ===============================
//  EVENTS
// ===============================




import SweetOclock from "../assets/Events/SweetOclock.webp";
import SweetOclock1 from "../assets/Events/SweetOclock1.webp";

export const EventSectionData = {
  events: {
    backgroundImage: SweetOclock,
    message: {
      before: "Place a bulk order (minimum 2) to a ",
      highlight: "single address",
      after: " in a few easy steps.",
    },
    shippingMessage: "Get free shipping when you spend $500.",
    shippingNote: "(exclusions apply)",
  },

  gifts: {
    backgroundImage: SweetOclock1,
    message: {
      before: "Send gifts to multiple recipients - ",
      highlight: "just upload their addresses",
      after: " or send e-gifts and let your recipients fill in the rest.",
    },
    shippingMessage: "Get 10% off when you spend $500, get 15% off when you spend $2,500, and get 20% off when you spend $10,000.",
    shippingNote: "(product discounts exclude taxes and shipping fees - exclusions apply)",
  },
};
