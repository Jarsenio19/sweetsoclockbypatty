
import "./HeaderEvent.css";
import Logo from "../../common/Logo/Logo";
import { useNavigate } from "react-router";

const HeaderEvent = ({
  cartCount = 0,
  signInPath = "/signin",
  cartPath = "/cart",
  poweredBy = "Jayson",
}) => {
  const navigate = useNavigate();

  return (
    <header className="event-header">
      <div className="container">
        <div className="event-header-container">

          <Logo className="event-header-logo" />

          <div className="event-header-actions">

            <div className="event-powered-by">
              <span>Powered by</span>
              <strong>{poweredBy}</strong>
            </div>

            <button
              className="event-header-btn event-signin-btn"
              onClick={() => navigate(signInPath)}
            >
              Sign in
            </button>

            <button
              className="event-header-btn event-cart-btn"
              onClick={() => navigate(cartPath)}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="19"
                height="19"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="9" cy="21" r="1" />
                <circle cx="20" cy="21" r="1" />
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
              </svg>

              <span>Cart</span>

              {cartCount > 0 && (
                <span className="event-cart-count">
                  {cartCount}
                </span>
              )}
            </button>

          </div>
        </div>
      </div>
    </header>
  );
};

export default HeaderEvent;
