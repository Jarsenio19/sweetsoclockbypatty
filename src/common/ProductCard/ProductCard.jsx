
import './ProductCard.css';
import { useState } from 'react';
import { useDispatch } from 'react-redux';

import {
  addToCart,
  openCart,
} from '../../redux/Features/Cart/CartSlice';

const ProductCard = ({
  image,
  hoverImage,
  productType,
  name,
  price,
  onClick,
}) => {

  const dispatch = useDispatch();

  const [isHovered, setIsHovered] = useState(false);

  // ADD TO CART
  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();

    dispatch(
      addToCart({
        image,
        hoverImage,
        productType,
        name,
        price,
      })
    );

    // OPEN CART
    dispatch(openCart());
  };

  // PRODUCT NAVIGATION
  const handleImageClick = (e) => {
    e.preventDefault();
    e.stopPropagation();

    onClick?.();
  };

  return (
    <div className="sales-box">

      {/* PRODUCT IMAGE */}

      <button
        type="button"
        className="product-image-wrapper"
        onClick={handleImageClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        aria-label={`View ${name} details`}
      >
        <img
          className="product-main-image"
          src={isHovered && hoverImage ? hoverImage : image}
          alt={name}
          draggable="false"
        />
      </button>

      {/* PRODUCT INFORMATION */}

      <div className="product-info fs-700 fw-regular text-neutral-100 bg-primary-400">

        <h3>{name}</h3>

        <div className="product-bottom">

          <div className="product-type">
            <span className="fs-100">
              PRODUCT TYPE
            </span>

            <h4 className="fw-regular">
              {productType}
            </h4>
          </div>

          <div className="product-price">

            <span className="fs-100">
              PRICE
            </span>

            <div className="price-row">
              <h4 className="price1">{price}</h4>
              <h4 className="price2">{price}</h4>
            </div>

          </div>

        </div>

        {/* ADD TO CART */}

        <button
          className="add-to-cart"
          type="button"
          onClick={handleAddToCart}
        >
          ADD TO CART
        </button>

      </div>

    </div>
  );
};

export default ProductCard;
