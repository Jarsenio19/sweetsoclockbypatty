
import React from "react";
import HeaderEvent from "../components/EventSection/HeaderEvent";
import EventSection from "../components/EventSection/EventSection";
import ProductShop from "../components/EventSection/ProductShop";

import { carouselCardsData } from "../data/ProductData";
import EventFooter from "../components/EventSection/EventFooter";

const Events = () => {
  return (
    <>
      <HeaderEvent />
      <EventSection pageType="events" />

      <ProductShop
        products={carouselCardsData}
        productType="GIFTING"
        limit={12}
      />

      <EventFooter />
    </>
  );
};

export default Events;
