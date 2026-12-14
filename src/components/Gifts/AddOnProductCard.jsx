
import React, { useState } from "react";
import "./AddOnProductCard.css";

const AddOnProductCard = ({ product, onProductClick }) => {

  const [isHovered, setIsHovered] = useState(false);

  if (!product) return null;

  const { image, hoverImage, name, price } = product;

  return (
    <div
      className="addon-product-card"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onProductClick?.(product)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onProductClick?.(product);
        }
      }}
    >

      {/* PRODUCT IMAGE */}

      <div className="addon-product-image">

        <img
          src={isHovered && hoverImage ? hoverImage : image}
          alt={name}
          loading="lazy"
        />

      </div>

      {/* PRODUCT INFORMATION */}

      <div className="addon-product-info">

        <h3 className="addon-product-name">
          {name}
        </h3>

        <p className="addon-product-price">
          {price}
        </p>

      </div>

    </div>
  );
};

export default AddOnProductCard;
