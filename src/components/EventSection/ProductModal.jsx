
import React, { useEffect, useState } from "react";
import "./ProductModal.css";

const ProductModal = ({
  isOpen,
  onClose,
  product,
  onAddToCart,
}) => {

  // MODAL STATES
  const [activeImage, setActiveImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState("Select");
  const [quantity, setQuantity] = useState(1);

  const [shippingOpen, setShippingOpen] = useState(false);
  const [giftShippingOpen, setGiftShippingOpen] = useState(false);

  // PRODUCT IMAGES
  const images = product
    ? [
      ...new Set(
        [product.image, product.hoverImage].filter(Boolean)
      ),
    ]
    : [];

  // CLOSE MODAL WITH ESCAPE KEY
  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.body.style.overflow = "hidden";

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = "";

      window.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, onClose]);

  // RESET STATES WHEN PRODUCT CHANGES
  useEffect(() => {
    if (!product) return;

    setActiveImage(0);
    setSelectedSize("Select");
    setQuantity(1);

    setShippingOpen(false);
    setGiftShippingOpen(false);

  }, [product]);

  // DON'T DISPLAY MODAL WITHOUT A SELECTED PRODUCT
  if (!isOpen || !product) return null;

  // ADD TO CART
  const handleAddToCart = () => {
    onAddToCart?.({
      ...product,
      selectedSize,
      quantity,
    });
  };

  return (
    <div
      className="product-modal-overlay"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >

      <div
        className="product-modal"
        role="dialog"
        aria-modal="true"
        aria-label={product.name}
      >

        {/* CLOSE BUTTON */}
        <button
          type="button"
          className="product-modal-close"
          onClick={onClose}
          aria-label="Close modal"
        >
          &times;
        </button>

        <div className="product-modal-content">

          {/* =================================
              LEFT: PRODUCT GALLERY
          ================================= */}

          <div className="product-gallery">

            {/* MAIN IMAGE */}
            <div className="modal-product-main-image">

              {images.length > 0 ? (

                <img
                  src={images[activeImage]}
                  alt={product.name}
                />

              ) : (

                <div className="product-image-placeholder">
                  No image available
                </div>

              )}

            </div>

            {/* IMAGE THUMBNAILS */}
            {images.length > 1 && (

              <div className="product-thumbnails">

                {images.map((image, index) => (

                  <button
                    type="button"
                    key={index}
                    className={`product-thumbnail ${activeImage === index ? "active" : ""
                      }`}
                    onClick={() => setActiveImage(index)}
                    aria-label={`View product image ${index + 1}`}
                  >

                    <img
                      src={image}
                      alt={`${product.name} ${index + 1}`}
                    />

                  </button>

                ))}

              </div>

            )}

          </div>

          {/* =================================
              RIGHT: PRODUCT INFORMATION
          ================================= */}

          <div className="product-information">

            {/* PRODUCT HEADING */}
            <div className="product-heading">

              <h2>{product.name}</h2>

              <p className="modal-product-price">
                {product.price}
              </p>

            </div>

            {/* SIZE OPTIONS */}
            <div className="product-size-section">

              <p className="product-size-label">
                Size: <strong>{selectedSize}</strong>
              </p>

              <div className="product-size-options">

                {["Select", "Classic", "Deluxe"].map((size) => (

                  <button
                    type="button"
                    key={size}
                    className={`size-option ${selectedSize === size ? "active" : ""
                      }`}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>

                ))}

              </div>

            </div>

            {/* QUANTITY NOTICE */}
            <div className="product-quantity-notice">
              Quantities are assigned per person at checkout.
            </div>

            {/* SHIPPING INFORMATION */}
            <div className="product-shipping">

              {/* STANDARD SHIPPING */}
              <button
                type="button"
                className="shipping-toggle"
                onClick={() => setShippingOpen(!shippingOpen)}
                aria-expanded={shippingOpen}
              >

                <span className="shipping-icon">
                  ♧
                </span>

                <span>
                  $12.00 shipping
                </span>

                <span
                  className={`shipping-chevron ${shippingOpen ? "expanded" : ""
                    }`}
                >
                  ⌄
                </span>

              </button>

              {shippingOpen && (

                <div className="shipping-details">
                  Standard shipping is $12.00 per order.
                  Shipping availability and delivery estimates
                  are confirmed during checkout.
                </div>

              )}

              {/* E-GIFT SHIPPING */}
              <button
                type="button"
                className="shipping-toggle"
                onClick={() =>
                  setGiftShippingOpen(!giftShippingOpen)
                }
                aria-expanded={giftShippingOpen}
              >

                <span className="shipping-icon">
                  ➤
                </span>

                <span>
                  E-gifts ship for $12.00
                </span>

                <span
                  className={`shipping-chevron ${giftShippingOpen ? "expanded" : ""
                    }`}
                >
                  ⌄
                </span>

              </button>

              {giftShippingOpen && (

                <div className="shipping-details">
                  Send a thoughtful gift directly to someone special.
                  Shipping charges are confirmed at checkout.
                </div>

              )}

            </div>

            {/* PRODUCT DESCRIPTION */}
            {product.description && (

              <div className="product-description">
                <p>{product.description}</p>
              </div>

            )}

            {/* WHAT'S INCLUDED */}
            {product.included && (

              <div className="product-included">

                <strong>
                  What's Included
                </strong>

                <p>{product.included}</p>

              </div>

            )}

            {/* PRODUCT ACTIONS */}
            <div className="product-modal-actions">

              {/* QUANTITY SELECTOR */}
              <div className="product-quantity">

                <button
                  type="button"
                  onClick={() =>
                    setQuantity((q) => Math.max(1, q - 1))
                  }
                  aria-label="Decrease quantity"
                >
                  −
                </button>

                <span>{quantity}</span>

                <button
                  type="button"
                  onClick={() =>
                    setQuantity((q) => q + 1)
                  }
                  aria-label="Increase quantity"
                >
                  +
                </button>

              </div>

              {/* CLOSE BUTTON */}
              <button
                type="button"
                className="product-close-button"
                onClick={onClose}
              >
                Close
              </button>

              {/* ADD TO CART */}
              <button
                type="button"
                className="product-add-button"
                onClick={handleAddToCart}
              >
                Add to cart
              </button>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default ProductModal;
