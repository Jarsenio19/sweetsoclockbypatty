
import { IoAdd, IoRemove } from "react-icons/io5";

import "./QuantityControl.css";

const QuantityControl = ({
  quantity,
  onIncrease,
  onDecrease,
}) => {

  return (
    <div className="quantity-control">

      <button
        onClick={onDecrease}
        aria-label="Decrease quantity"
      >
        <IoRemove />
      </button>

      <span>
        {String(quantity).padStart(2, "0")}
      </span>

      <button
        onClick={onIncrease}
        aria-label="Increase quantity"
      >
        <IoAdd />
      </button>

    </div>
  );
};

export default QuantityControl;
