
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
