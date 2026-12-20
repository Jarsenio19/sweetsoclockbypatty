
import React, { useState } from "react";
import "./ProductBox.css";
import ViewButton from "./ViewButton";

const ProductBox = ({ product, onProductClick }) => {
  const [isHovered, setIsHovered] = useState(false);

  if (!product) return null;

  const { image, hoverImage, name, price } = product;

  return (
    <div
      className="product-box"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onProductClick?.(product)}
    >

      <div className="product-box-image">

        <img
          src={isHovered && hoverImage ? hoverImage : image}
          alt={name}
          loading="lazy"
        />

        <ViewButton
          isHovered={isHovered}
          productName={name}
          onClick={() => onProductClick?.(product)}
        />

      </div>

      <div className="product-box-info">

        <h3 className="product-box-name">{name}</h3>

        <p className="product-box-price">{price}</p>

      </div>

    </div>
  );
};

export default ProductBox;
