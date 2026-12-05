
// ===============================
// PRODUCT IMAGES
// ===============================

import Product1 from "../assets/Product/Product1.png";
import Product2 from "../assets/Product/Product2.png";
import Product3 from "../assets/Product/Product3.png";
import GlutenFreeChocolateChipCookies from "../assets/Product/GlutenFreeChocolateChipCookies.png";
import ButterCrunchCookies from "../assets/Product/ButterCrunchCookies.png";
import LemonCookies from "../assets/Product/LemonCookies.png";
import OatmeaRaisinCookies from "../assets/Product/OatmeaRaisinCookies.png";
import SaltedCaramelChocolateChipCookies from "../assets/Product/SaltedCaramelChocolateChipCookies.png";
import SoftBakedDarkChocolateChunkCookies from "../assets/Product/SoftBakedDarkChocolateChunkCookies.png";
import SoftBakedDoubleChocolateChipCookies from "../assets/Product/SoftBakedDoubleChocolateChipCookies.png";
import WalnutChocolateChipCookies from "../assets/Product/WalnutChocolateChipCookies.png";
import WhiteChocolateMacadamiaNutCookies from "../assets/Product/WhiteChocolateMacadamiaNutCookies.png";
import HolidayCookieGiftBox from "../assets/Product/HolidayCookieGiftBox.png";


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
  {
    image: GlutenFreeChocolateChipCookies,
    hoverImage: Product2,
    productType: "COOKIES",
    name: "Gluten Free Chocolate Chip Cookies",
    price: "$18",
  },
  {
    image: ButterCrunchCookies,
    hoverImage: Product2,
    productType: "COOKIES",
    name: "Butter Crunch Cookies",
    price: "$18",
  },
  {
    image: LemonCookies,
    hoverImage: Product2,
    productType: "COOKIES",
    name: "Lemon Cookies",
    price: "$18",
  },
  {
    image: OatmeaRaisinCookies,
    hoverImage: Product2,
    productType: "COOKIES",
    name: "Oatmeal Raisin Cookies",
    price: "$18",
  },
  {
    image: SaltedCaramelChocolateChipCookies,
    hoverImage: Product2,
    productType: "COOKIES",
    name: "Salted Caramel Chocolate Chip Cookies",
    price: "$18",
  },
  {
    image: SoftBakedDarkChocolateChunkCookies,
    hoverImage: Product2,
    productType: "COOKIES",
    name: "Soft BakedDark Chocolate Chunk Cookies",
    price: "$18",
  },
  {
    image: SoftBakedDoubleChocolateChipCookies,
    hoverImage: Product2,
    productType: "COOKIES",
    name: "Soft Baked Double Chocolate Chip Cookies",
    price: "$18",
  },
  {
    image: WalnutChocolateChipCookies,
    hoverImage: Product2,
    productType: "COOKIES",
    name: "Walnut Chocolate Chip Cookies",
    price: "$18",
  },
  {
    image: WhiteChocolateMacadamiaNutCookies,
    hoverImage: Product2,
    productType: "COOKIES",
    name: "White Chocolate Macadamia Nut Cookies",
    price: "$18",
  },


  // ===============================
  // GIFTING
  // ===============================

  {
    image: HolidayCookieGiftBox,
    hoverImage: Product2,
    productType: "GIFTING",
    name: "Holiday Cookie Gift Box",
    price: "$18",
  },
];

// ===============================
// SHOP FILTER OPTIONS
// ===============================

export const categories = [
  "Bakery Items",
  "Cookies",
  "Gifting",
  "Merch",
];

export const flavors = [
  "Chocolate",
  "Vanilla",
  "Peanut Butter",
  "Sugar",
];

export const dietaryOptions = [
  "Gluten Free",
  "Nut Free",
  "Vegan",
];

export const basketOptions = [
  "Cookies",
  "Brownies",
  "Assorted Treats",
];
