
// ===============================
// PRODUCT IMAGES
// ===============================

import Product1 from "../assets/Product/Cookies/Product1.png";
import Product2 from "../assets/Product/Cookies/Product2.png";
import Product3 from "../assets/Product/Cookies/Product3.png";
import GlutenFreeChocolateChipCookies from "../assets/Product/Cookies/GlutenFreeChocolateChipCookies.png";
import ButterCrunchCookies from "../assets/Product/Cookies/ButterCrunchCookies.png";
import LemonCookies from "../assets/Product/Cookies/LemonCookies.png";
import OatmeaRaisinCookies from "../assets/Product/Cookies/OatmeaRaisinCookies.png";
import SaltedCaramelChocolateChipCookies from "../assets/Product/Cookies/SaltedCaramelChocolateChipCookies.png";
import SoftBakedDarkChocolateChunkCookies from "../assets/Product/Cookies/SoftBakedDarkChocolateChunkCookies.png";
import SoftBakedDoubleChocolateChipCookies from "../assets/Product/Cookies/SoftBakedDoubleChocolateChipCookies.png";
import WalnutChocolateChipCookies from "../assets/Product/Cookies/WalnutChocolateChipCookies.png";
import WhiteChocolateMacadamiaNutCookies from "../assets/Product/Cookies/WhiteChocolateMacadamiaNutCookies.png";

import HolidayCookieGiftBox from "../assets/Product/Gifting/HolidayCookieGiftBox.png";
import HolidayGiftSet from "../assets/Product/Gifting/HolidayGiftSet.png";
import HolidayBasket from "../assets/Product/Gifting/HolidayBasket.png";
import BestofSouthampton from "../assets/Product/Gifting/BestofSouthampton.png";
import PartyFavors from "../assets/Product/Gifting/PartyFavors.png";
import PattysCookieAssortmentGiftBox from "../assets/Product/Gifting/PattysCookieAssortmentGiftBox.png";
import CookieBasket from "../assets/Product/Gifting/CookieBasket.png";
import ChocolateLoversBasket from "../assets/Product/Gifting/ChocolateLoversBasket.png";
import PattysFavorites from "../assets/Product/Gifting/PattysFavorites.png";
import DessertGiftSet from "../assets/Product/Gifting/DessertGiftSet.png";
import DigitalGiftCard from "../assets/Product/Gifting/DigitalGiftCard.png";
import BakeryGiftSet from "../assets/Product/Gifting/BakeryGiftSet.png";
import PattysBakeShopBrewforTwo from "../assets/Product/Gifting/PattysBakeShopBrewforTwo.png";

import PecanPie from "../assets/Product/Bakery/PecanPie.png";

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


// ===============================
// SHOP PRODUCTS
// ===============================



// ===============================
// COOKIES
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
    productType: ["GIFTING", "BAKERY"],
    name: "Holiday Cookie Gift Box",
    price: "$14",
  },
  {
    image: HolidayGiftSet,
    hoverImage: Product2,
    productType: ["GIFTING", "BAKERY"],
    name: "Holiday Gift Set",
    price: "$80",
  },
  {
    image: HolidayBasket,
    hoverImage: Product2,
    productType: "GIFTING",
    name: "Holiday Basket",
    price: "$65",
  },
  {
    image: BestofSouthampton,
    hoverImage: Product2,
    productType: "GIFTING",
    name: "Best of Southampton",
    price: "$85",
  },
  {
    image: PartyFavors,
    hoverImage: Product2,
    productType: "GIFTING",
    name: "Party Favors",
    price: "$45",
  },
  {
    image: PattysCookieAssortmentGiftBox,
    hoverImage: Product2,
    productType: "GIFTING",
    name: "Patty's Cookie Assortment Gift Box",
    price: "$15",
  },
  {
    image: CookieBasket,
    hoverImage: Product2,
    productType: "GIFTING",
    name: "Cookie Basket",
    price: "$35",
  },
  {
    image: ChocolateLoversBasket,
    hoverImage: Product2,
    productType: "GIFTING",
    name: "Chocolate Lovers Basket",
    price: "$45",
  },
  {
    image: PattysFavorites,
    hoverImage: Product2,
    productType: "GIFTING",
    name: "Patty's Favorites",
    price: "$45",
  },
  {
    image: DessertGiftSet,
    hoverImage: Product2,
    productType: ["GIFTING", "BAKERY"],
    name: "Dessert GiftSet",
    price: "$65",
  },
  {
    image: DigitalGiftCard,
    hoverImage: Product2,
    productType: "GIFTING",
    name: "Digital Gift Card",
    price: "$65",
  },
  {
    image: BakeryGiftSet,
    hoverImage: Product2,
    productType: ["GIFTING", "BAKERY"],
    name: "Bakery Gift Set",
    price: "$65",
  },
  {
    image: PattysBakeShopBrewforTwo,
    hoverImage: Product2,
    productType: "GIFTING",
    name: "Patty's Bake Shop Brew for Two",
    price: "$65",
  },


  // ===============================
  // GIFTING
  // ===============================

  {
    image: PecanPie,
    hoverImage: Product2,
    productType: "BAKERY",
    name: "Pecan Pie",
    price: "$32",
  },




];


