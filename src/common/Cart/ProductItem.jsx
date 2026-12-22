
import { IoAdd } from "react-icons/io5";
import { useDispatch } from "react-redux";

import {
  addToCart,
  openCart,
} from "../../redux/Features/Cart/CartSlice";

import "./ProductItem.css";

const ProductItem = ({ product }) => {

  const dispatch = useDispatch();

  // ADD PRODUCT TO CART
  const handleAddToCart = (e) => {
    e.stopPropagation();

    dispatch(addToCart(product));
    dispatch(openCart());
  };

  // KEYBOARD ACCESSIBILITY
  const handleKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();

      dispatch(addToCart(product));
      dispatch(openCart());
    }
  };

  return (
    <div
      className="product-item"
      onClick={handleAddToCart}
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
