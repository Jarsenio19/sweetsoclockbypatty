
import React from "react";
import "./EventFooter.css";

const EventFooter = () => {
  return (
    <footer className="shop-footer">
      <div className="container shop-footer-container">

        {/* LEFT SIDE */}
        <div className="shop-footer-left">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5z" />
          </svg>

          <strong>Questions?</strong>

          <a href="mailto:jay.arsenio19@gmail.com">
            Contact jay.arsenio19@gmail.com
          </a>
        </div>

        {/* RIGHT SIDE */}
        <div className="shop-footer-right">

          <a href="#">Terms of Service</a>

          <span>|</span>

          <a href="#">Privacy Policy</a>

          <span>|</span>

          <a href="#">For Agents</a>

          <span>|</span>

          <div className="shop-footer-powered">
            Powered by <strong>Jayson</strong>
          </div>

        </div>

      </div>
    </footer>
  );
};

export default EventFooter;
