
import React, { useState } from "react";
import "./ProductBox.css";

const ProductBox = ({ product, onProductClick }) => {
  const [isHovered, setIsHovered] = useState(false);

  if (!product) return null;

  const {
    image,
    hoverImage,
    name,
    price,
  } = product;

  return (
    <div
      className="product-box"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onProductClick?.(product)}
    >

      {/* PRODUCT IMAGE */}
      <div className="product-box-image">

        <img
          src={
            isHovered && hoverImage
              ? hoverImage
              : image
          }
          alt={name}
          loading="lazy"
        />

        {/* HOVER VIEW BUTTON */}
        <button
          type="button"
          className={`product-view-btn ${isHovered ? "show" : ""
            }`}
          onClick={(e) => {
            e.stopPropagation();
            onProductClick?.(product);
          }}
          tabIndex={isHovered ? 0 : -1}
          aria-label={`View ${name}`}
        >
          View
        </button>

      </div>

      {/* PRODUCT INFORMATION */}
      <div className="product-box-info">

        <h3 className="product-box-name">
          {name}
        </h3>

        <p className="product-box-price">
          {price}
        </p>

      </div>

    </div>
  );
};

export default ProductBox;
