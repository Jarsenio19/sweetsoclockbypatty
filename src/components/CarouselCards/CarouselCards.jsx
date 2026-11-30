
import { useState } from "react";
import { useNavigate } from "react-router";
import "./CarouselCards.css";

import ProductCard from "../../common/ProductCard/ProductCard";

import {
  FaCircleChevronLeft,
  FaCircleChevronRight,
} from "react-icons/fa6";

import { carouselCardsData } from "../../data/Data";

const CarouselCards = () => {
  const visibleCards = 3;

  const [index, setIndex] = useState(0);
  const navigate = useNavigate();

  const next = () => {
    if (index < carouselCardsData.length - visibleCards) {
      setIndex(index + 1);
    }
  };

  const prev = () => {
    if (index > 0) {
      setIndex(index - 1);
    }
  };

  return (
    <section className="container">
      <div className="carousel-content">

        <h1 className="text-primary-400 fw-bold fs-1100">
          Best Sellers
        </h1>

        <h2 className="fw-regular fs-700">
          SEE WHAT PEOPLE ARE LOVING
        </h2>

        <div className="carousel-viewport">
          <div
            className="carousel-track"
            style={{
              transform: `translateX(-${index * (100 / visibleCards)}%)`,
            }}
          >
            {carouselCardsData.map((item, productIndex) => (
              <div className="carousel-item" key={productIndex}>
                <ProductCard
                  image={item.image}
                  hoverImage={item.hoverImage}
                  productType={item.productType}
                  name={item.name}
                  price={item.price}
                  onClick={() => navigate(`/product/${productIndex}`)}
                />
              </div>
            ))}
          </div>
        </div>

        <div className="carousel-controls">

          <button
            className="nav-btn"
            onClick={prev}
            disabled={index === 0}
          >
            <FaCircleChevronLeft />
          </button>

          <button
            className="nav-btn"
            onClick={next}
            disabled={
              index >= carouselCardsData.length - visibleCards
            }
          >
            <FaCircleChevronRight />
          </button>

        </div>
      </div>
    </section>
  );
};

export default CarouselCards;
