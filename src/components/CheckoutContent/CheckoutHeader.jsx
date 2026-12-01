import Logo from "../../common/Logo/Logo";
import "./CheckoutHeader.css";

const CheckoutHeader = ({ showCart = true }) => {
  return (
    <header className="checkout-header">

      <div className="checkout-header-logo">
        <Logo />
      </div>

      {showCart && (
        <div className="checkout-header-cart">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="23"
            height="23"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-label="Shopping bag"
            role="img"
          >
            <path d="M5 8h14l1 12H4L5 8Z" />
            <path d="M9 9V6a3 3 0 0 1 6 0v3" />
          </svg>
        </div>
      )}

    </header>
  );
};

export default CheckoutHeader;