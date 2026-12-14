
import React from "react";
import { carouselCardsData } from "../../data/ProductData";
import AddOnProductCard from "./AddOnProductCard";
import "./AddOnProducts.css";

const AddOnProducts = ({ onProductClick }) => {

  // GET ONLY 7 MERCH PRODUCTS
  const addonProducts = carouselCardsData
    .filter((product) => product.productType === "MERCH")
    .slice(0, 7);

  return (
    <section className="addon-products-section">

      <div className="container">

        <h2 className="addon-products-title">
          Add-on items
        </h2>

        <div className="addon-products-grid">

          {addonProducts.map((product) => (
            <AddOnProductCard
              key={product.name}
              product={product}
              onProductClick={onProductClick}
            />
          ))}

        </div>

      </div>

    </section>
  );
};

export default AddOnProducts;
