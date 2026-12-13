
import React from "react";
import HeaderEvent from "../components/EventSection/HeaderEvent";
import EventSection from "../components/EventSection/EventSection";
import ProductShop from "../components/EventSection/ProductShop";

import { carouselCardsData } from "../data/ProductData";

const Events = () => {
  return (
    <>
      <HeaderEvent />
      <EventSection />
      <ProductShop products={carouselCardsData} />
    </>
  );
};

export default Events;
