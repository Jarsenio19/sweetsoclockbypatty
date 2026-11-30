
import './ProductCard.css';
import { useCart } from '../../context/CartContext';
import { useState } from 'react';

const ProductCard = ({
  image,
  hoverImage,
  productType,
  name,
  price,
  onClick, // ADDED
}) => {

  const { addToCart } = useCart();
  const [isHovered, setIsHovered] = useState(false);

  const handleAddToCart = (e) => {
    e.stopPropagation();

    addToCart({
      image,
      productType,
      name,
      price,
    });
  };

  return (
    <div className="sales-box">

      {/* PRODUCT IMAGE */}
      <div
        className="product-image-wrapper"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={onClick} // ADDED
        style={{ cursor: 'pointer' }}
      >

        <img
          className="product-main-image"
          src={isHovered && hoverImage ? hoverImage : image}
          alt={name}
        />

      </div>

      {/* PRODUCT INFORMATION */}
      <div className="product-info fs-700 fw-regular text-neutral-100 bg-primary-400">

        <h3>{name}</h3>

        <div className="product-bottom">

          <div className="product-type">
            <span className="fs-100">SIZE</span>
            <h4 className="fw-regular">{productType}</h4>
          </div>

          <div className="product-price">
            <span className="fs-100">PRICE</span>

            <div className="price-row">
              <h4 className="price1">{price}</h4>
              <h4 className="price2">{price}</h4>
            </div>
          </div>

        </div>

        <button
          className="add-to-cart"
          onClick={handleAddToCart}
        >
          ADD TO CART
        </button>

      </div>

    </div>
  );
};

export default ProductCard;
