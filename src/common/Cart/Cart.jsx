
import { useState } from "react";
import { useNavigate } from "react-router";

import { IoCartOutline } from "react-icons/io5";

import { carouselCardsData } from "../../data/ProductData";
import { useCart } from "../../context/CartContext";

import CartItem from "./CartItem";
import ProductSlider from "./ProductSlider";

import "./Cart.css";

const FREE_SHIPPING = 25;

// =====================================
// PRICE CONVERSION
// =====================================

const getPrice = (price) => {
  return Number(String(price).replace(/[^0-9.]/g, "")) || 0;
};

// =====================================
// MAIN CART
// =====================================

const Cart = () => {

  const navigate = useNavigate();

  const {
    cartItems,
    cartOpen,
    setCartOpen,
    addToCart,
    increaseQuantity,
    decreaseQuantity,
    removeItem,
  } = useCart();

  const [discountCode, setDiscountCode] = useState("");
  const [discountMessage, setDiscountMessage] = useState("");

  // TOTAL ITEMS

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // SUBTOTAL

  const subtotal = cartItems.reduce(
    (total, item) =>
      total + getPrice(item.price) * item.quantity,
    0
  );

  // FREE SHIPPING

  const remainingShipping = Math.max(
    FREE_SHIPPING - subtotal,
    0
  );

  const shippingProgress = Math.min(
    (subtotal / FREE_SHIPPING) * 100,
    100
  );

  // DISCOUNT

  const applyDiscount = () => {

    if (!discountCode.trim()) {
      setDiscountMessage("Please enter a discount code.");
    } else {
      setDiscountMessage("Please enter a valid discount code.");
    }

  };

  // CHECKOUT

  const handleCheckout = () => {

    if (!cartItems.length) return;

    navigate("/checkout", {
      state: {
        cartItems,
      },
    });

    setCartOpen(false);
  };

  // MULTIPLE ADDRESS CHECKOUT

  const handleMultipleAddresses = () => {

    navigate("/ship-multiple-addresses", {
      state: {
        cartItems,
        multipleAddresses: true,
      },
    });

    setCartOpen(false);
  };

  // PRODUCT SLIDER

  const renderProducts = () => (

    <ProductSlider
      products={carouselCardsData}
      addToCart={addToCart}
    />

  );

  // =====================================
  // CART UI
  // =====================================

  return (
    <>

      {/* CART ICON */}

      <div className="cart-icon-wrapper">

        <IoCartOutline
          className="cart-icon"
          onClick={() => setCartOpen(true)}
        />

        {totalItems > 0 && (
          <span className="cart-count">
            {totalItems}
          </span>
        )}

      </div>

      {/* OVERLAY */}

      <div
        className={`cart-overlay ${cartOpen ? "active" : ""}`}
        onClick={() => setCartOpen(false)}
      />

      {/* CART SIDEBAR */}

      <div className={`cart-sidebar ${cartOpen ? "active" : ""}`}>

        {cartItems.length === 0 ? (

          <>
            <button
              className="cart-close-btn"
              onClick={() => setCartOpen(false)}
              aria-label="Close cart"
            >
              ×
            </button>

            <div className="cart-content empty-cart-content">

              <p className="empty-cart-message">
                Looks like you haven’t added anything yet,
                let’s get you started!
              </p>

              <button
                className="continue-shopping-btn"
                onClick={() => setCartOpen(false)}
              >
                Continue shopping
              </button>

              <section className="best-sellers">

                <h3>SHOP BEST SELLERS</h3>

                {renderProducts()}

              </section>

            </div>
          </>

        ) : (

          <>

            {/* CART HEADER */}

            <div className="cart-header">

              <h2>Cart ({totalItems})</h2>

              <button
                className="cart-close-btn"
                onClick={() => setCartOpen(false)}
                aria-label="Close cart"
              >
                ×
              </button>

            </div>

            <div className="cart-content added-cart-content">

              {/* FREE SHIPPING */}

              <div className="shipping-section">

                {remainingShipping > 0 ? (

                  <p>
                    You're{" "}
                    <strong>
                      ${remainingShipping.toFixed(2)}
                    </strong>{" "}
                    away from free shipping
                  </p>

                ) : (

                  <p>
                    <strong>Congratulations!</strong>{" "}
                    You've unlocked free shipping!
                  </p>

                )}

                <div className="shipping-progress">

                  <div
                    style={{
                      width: `${shippingProgress}%`,
                    }}
                  />

                </div>

              </div>

              {/* CART PRODUCTS */}

              <div className="cart-items">

                {cartItems.map((item) => (

                  <CartItem
                    key={item.name}
                    item={item}
                    increaseQuantity={increaseQuantity}
                    decreaseQuantity={decreaseQuantity}
                    removeItem={removeItem}
                  />

                ))}

              </div>

              {/* RECOMMENDED PRODUCTS */}

              <section className="recommended-section">

                <h3>YOU MAY ALSO LIKE</h3>

                {renderProducts()}

              </section>

              {/* CART BOTTOM */}

              <div className="cart-bottom">

                <div className="bottom-progress">

                  <div
                    style={{
                      width: `${shippingProgress}%`,
                    }}
                  />

                </div>

                {/* DISCOUNT CODE */}

                <div className="discount-section">

                  <input
                    type="text"
                    placeholder="DISCOUNT CODE"
                    value={discountCode}
                    onChange={(e) => {
                      setDiscountCode(e.target.value);
                      setDiscountMessage("");
                    }}
                  />

                  <button onClick={applyDiscount}>
                    Apply
                  </button>

                </div>

                {discountMessage && (
                  <p className="discount-message">
                    {discountMessage}
                  </p>
                )}

                {/* SUBTOTAL */}

                <div className="subtotal-section">

                  <h3>SUBTOTAL</h3>

                  <p>
                    ${subtotal.toFixed(2)}
                  </p>

                </div>

                {/* CART ACTIONS */}

                <div className="cart-actions">

                  <button
                    className="multiple-address-btn"
                    onClick={handleMultipleAddresses}
                  >
                    Ship to Multiple Addresses
                  </button>

                  <button
                    className="checkout-btn"
                    onClick={handleCheckout}
                  >
                    Checkout
                  </button>

                </div>

              </div>

            </div>

          </>

        )}

      </div>

    </>
  );
};

export default Cart;
