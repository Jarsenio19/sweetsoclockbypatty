
import { IoAdd } from "react-icons/io5";

import "./ProductItem.css";

const ProductItem = ({ product, addToCart }) => {

  // ADD PRODUCT TO CART
  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToCart(product);
  };

  // KEYBOARD ACCESSIBILITY
  const handleKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      addToCart(product);
    }
  };

  return (
    <div
      className="product-item"
      onClick={() => addToCart(product)}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
      aria-label={`Add ${product.name} to cart`}
    >

      {/* PRODUCT IMAGE */}
      <div className="product-item-image">

        <img
          src={product.image}
          alt={product.name}
        />

        {/* ADD BUTTON */}
        <button
          type="button"
          className="add-product-btn"
          onClick={handleAddToCart}
          aria-label={`Add ${product.name} to cart`}
        >
          <IoAdd />
        </button>

      </div>

      {/* PRODUCT INFORMATION */}
      <div className="product-item-info">

        <h4>{product.name}</h4>

        <p>{product.price}</p>

      </div>

    </div>
  );
};

export default ProductItem;
