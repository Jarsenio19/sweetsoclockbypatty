
import { IoTrashOutline } from "react-icons/io5";
import { useDispatch } from "react-redux";

import {
  increaseQuantity,
  decreaseQuantity,
  removeItem,
} from "../../redux/Features/Cart/CartSlice";

import QuantityControl from "./QuantityControl";

import "./CartItem.css";

const getPrice = (price) => {
  return Number(String(price).replace(/[^0-9.]/g, "")) || 0;
};

const CartItem = ({ item }) => {

  const dispatch = useDispatch();

  // INCREASE QUANTITY
  const handleIncrease = () => {
    dispatch(increaseQuantity(item.name));
  };

  // DECREASE QUANTITY
  const handleDecrease = () => {
    dispatch(decreaseQuantity(item.name));
  };

  // REMOVE ITEM
  const handleRemove = () => {
    dispatch(removeItem(item.name));
  };

  // TOTAL PRICE
  const totalPrice = getPrice(item.price) * item.quantity;

  return (
    <div className="cart-item">

      {/* PRODUCT IMAGE */}

      <img
        className="cart-item-image"
        src={item.image}
        alt={item.name}
      />

      {/* PRODUCT INFORMATION */}

      <div className="cart-item-info">

        <h3>{item.name}</h3>

        <QuantityControl
          quantity={item.quantity}
          onIncrease={handleIncrease}
          onDecrease={handleDecrease}
        />

      </div>

      {/* REMOVE AND PRICE */}

      <div className="cart-item-right">

        <button
          className="remove-item-btn"
          onClick={handleRemove}
          aria-label={`Remove ${item.name}`}
        >
          <IoTrashOutline />
        </button>

        <p>${totalPrice.toFixed(2)}</p>

      </div>

    </div>
  );
};

export default CartItem;
