
import React, { useState } from "react";
import { useParams, Navigate } from "react-router";
import { useDispatch } from "react-redux";

import { carouselCardsData } from "../../data/ProductData";

import {
  addToCart,
  openCart,
} from "../../redux/Features/Cart/CartSlice";

import "./ProductDetailsContent.css";

const ProductDetailsContent = () => {

  const { id } = useParams();
  const dispatch = useDispatch();

  const product = carouselCardsData[Number(id)];

  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isIncludedOpen, setIsIncludedOpen] = useState(false);

  // INVALID PRODUCT ID
  if (
    !Number.isInteger(Number(id)) ||
    Number(id) < 0 ||
    !product
  ) {
    return <Navigate to="/" replace />;
  }

  // PRODUCT IMAGES
  const productImages = [
    product.image,
    product.hoverImage,
  ].filter(Boolean);

  // ADD TO CART
  const handleAddToCart = () => {

    dispatch(
      addToCart({
        image: product.image,
        hoverImage: product.hoverImage,
        productType: product.productType,
        name: product.name,
        price: product.price,
        quantity: quantity,
      })
    );

    // OPEN CART
    dispatch(openCart());
  };

  return (
    <section className="product-details-page container">

      {/* PRODUCT GALLERY */}
      <div className="product-gallery">

        <div className="product-thumbnails">

          {productImages.map((image, index) => (
            <button
              key={index}
              className={`thumbnail ${selectedImage === index ? "active" : ""
                }`}
              onClick={() => setSelectedImage(index)}
            >
              <img
                src={image}
                alt={`${product.name} view ${index + 1}`}
              />
            </button>
          ))}

        </div>

        <div className="product-main-image">

          <img
            src={productImages[selectedImage]}
            alt={product.name}
          />

        </div>

      </div>

      {/* PRODUCT INFORMATION */}
      <div className="product-information">

        <div className="product-header">

          <div className="product-heading">

            <div className="product-rating">

              <span className="stars">
                ★★★★★
              </span>

              <span>4.7 (47)</span>

              <button className="review-link">
                Write a review
              </button>

            </div>

            <h1>{product.name}</h1>

          </div>

          <span className="product-price">
            {product.price}
          </span>

        </div>

        {/* DESCRIPTION */}
        <div className="product-description">

          <span className="section-label">
            DESCRIPTION
          </span>

          <p>
            {product.description || "N/A"}
          </p>

        </div>

        {/* WHAT'S INCLUDED */}
        <div className="product-accordion">

          <button
            className="accordion-trigger"
            onClick={() =>
              setIsIncludedOpen(!isIncludedOpen)
            }
            aria-expanded={isIncludedOpen}
          >

            <span>
              WHAT'S INCLUDED
            </span>

            <span
              className={`accordion-arrow ${isIncludedOpen ? "rotated" : ""
                }`}
            >
              ▼
            </span>

          </button>

          {isIncludedOpen && (

            <div className="accordion-content">

              <p>
                {product.included || "N/A"}
              </p>

            </div>

          )}

        </div>

        {/* PRODUCT TYPE */}
        <div className="product-type">

          <span className="section-label">
            PRODUCT TYPE
          </span>

          <p>
            {Array.isArray(product.productType)
              ? product.productType.join(", ")
              : product.productType}
          </p>

        </div>

        {/* PRODUCT ACTIONS */}
        <div className="product-actions">

          {/* QUANTITY SELECTOR */}
          <div className="quantity-selector">

            <button
              onClick={() =>
                setQuantity(Math.max(1, quantity - 1))
              }
              disabled={quantity === 1}
              aria-label="Decrease quantity"
            >
              −
            </button>

            <span>
              {String(quantity).padStart(2, "0")}
            </span>

            <button
              onClick={() => setQuantity(quantity + 1)}
              aria-label="Increase quantity"
            >
              +
            </button>

          </div>

          {/* ADD TO CART */}
          <button
            className="add-to-cart"
            onClick={handleAddToCart}
          >
            Add to Cart
          </button>

        </div>

      </div>

    </section>
  );
};

export default ProductDetailsContent;
