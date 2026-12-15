
import React from "react";
import HeaderEvent from "../components/EventSection/HeaderEvent";
import EventSection from "../components/EventSection/EventSection";
import ProductShop from "../components/EventSection/ProductShop";

import { carouselCardsData } from "../data/ProductData";
import AddOnProducts from "../components/Gifts/AddOnProducts";
import EventFooter from "../components/EventSection/EventFooter";

const Gifts = () => {
  return (
    <>
      <HeaderEvent />
      <EventSection pageType="gifts" />

      <ProductShop
        products={carouselCardsData}
        productType="COOKIES"
        limit={12}
      />

      <AddOnProducts />
      <EventFooter />
    </>
  );
};

export default Gifts;
