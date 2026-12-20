
import React from "react";
import "./ViewButton.css";

const ViewButton = ({
  onClick,
  isHovered = false,
  productName = "product",
  className = "",
}) => {
  return (
    <button
      type="button"
      className={`reusable-view-btn ${isHovered ? "show" : ""} ${className}`}
      onClick={(e) => {
        e.stopPropagation();
        onClick?.();
      }}
      tabIndex={isHovered ? 0 : -1}
      aria-label={`View ${productName}`}
    >
      View
    </button>
  );
};

export default ViewButton;
