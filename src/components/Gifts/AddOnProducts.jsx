
import React, { useState } from "react";
import { carouselCardsData } from "../../data/ProductData";
import AddOnProductCard from "./AddOnProductCard";
import ProductModal from "../EventSection/ProductModal";
import "./AddOnProducts.css";

const AddOnProducts = () => {

  const [selectedProduct, setSelectedProduct] = useState(null);

  // GET ONLY 7 MERCH PRODUCTS
  const addonProducts = carouselCardsData
    .filter((product) => product.productType === "MERCH")
    .slice(0, 7);

  // OPEN MODAL
  const handleProductClick = (product) => {
    setSelectedProduct(product);
  };

  // CLOSE MODAL
  const handleCloseModal = () => {
    setSelectedProduct(null);
  };

  // ADD TO CART
  const handleAddToCart = (product) => {
    console.log("Added to cart:", product);

    handleCloseModal();
  };

  return (
    <>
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
                onProductClick={handleProductClick}
              />
            ))}

          </div>

        </div>

      </section>

      {/* PRODUCT MODAL */}

      <ProductModal
        isOpen={Boolean(selectedProduct)}
        onClose={handleCloseModal}
        product={selectedProduct}
        onAddToCart={handleAddToCart}
      />
    </>
  );
};

export default AddOnProducts;
