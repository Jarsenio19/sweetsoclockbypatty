
import { IoAdd, IoRemove } from "react-icons/io5";

import "./QuantityControl.css";

const QuantityControl = ({
  quantity,
  onIncrease,
  onDecrease,
}) => {

  return (
    <div className="quantity-control">

      {/* DECREASE QUANTITY */}
      <button
        type="button"
        onClick={onDecrease}
        disabled={quantity <= 1}
        aria-label="Decrease quantity"
      >
        <IoRemove />
      </button>

      {/* CURRENT QUANTITY */}
      <span>
        {String(quantity).padStart(2, "0")}
      </span>

      {/* INCREASE QUANTITY */}
      <button
        type="button"
        onClick={onIncrease}
        aria-label="Increase quantity"
      >
        <IoAdd />
      </button>

    </div>
  );
};

export default QuantityControl;
