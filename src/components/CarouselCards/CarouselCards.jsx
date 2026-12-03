
import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router";
import "./CarouselCards.css";

import ProductCard from "../../common/ProductCard/ProductCard";

import {
  FaCircleChevronLeft,
  FaCircleChevronRight,
} from "react-icons/fa6";

import { carouselCardsData } from "../../data/ProductData";

const CarouselCards = () => {
  const navigate = useNavigate();

  const [index, setIndex] = useState(0);
  const [visibleCards, setVisibleCards] = useState(3);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);

  const startX = useRef(0);
  const dragDistance = useRef(0);
  const pointerActive = useRef(false);
  const wasDragged = useRef(false);

  const maxIndex = Math.max(
    0,
    carouselCardsData.length - visibleCards
  );

  // RESPONSIVE CARDS
  useEffect(() => {
    const updateVisibleCards = () => {
      if (window.innerWidth <= 480) {
        setVisibleCards(1);
      } else if (window.innerWidth <= 768) {
        setVisibleCards(2);
      } else {
        setVisibleCards(3);
      }
    };

    updateVisibleCards();

    window.addEventListener("resize", updateVisibleCards);

    return () => {
      window.removeEventListener("resize", updateVisibleCards);
    };
  }, []);

  // KEEP INDEX IN RANGE
  useEffect(() => {
    setIndex((prev) => Math.min(prev, maxIndex));
  }, [maxIndex]);

  // NEXT / PREVIOUS
  const next = () => {
    setIndex((prev) => Math.min(prev + 1, maxIndex));
  };

  const prev = () => {
    setIndex((prev) => Math.max(prev - 1, 0));
  };

  // DOTS
  const positions = [
    0,
    Math.round(maxIndex / 2),
    maxIndex,
  ];

  const activeDot =
    maxIndex === 0
      ? 0
      : index === 0
        ? 0
        : index === maxIndex
          ? 2
          : 1;

  const goToDot = (dotIndex) => {
    setIndex(positions[dotIndex]);
  };

  // DRAG START
  const handlePointerDown = (e) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;

    if (e.target.closest("button")) return;

    startX.current = e.clientX;
    dragDistance.current = 0;
    pointerActive.current = true;
    wasDragged.current = false;

    setDragOffset(0);
    setIsDragging(true);

    e.currentTarget.setPointerCapture(e.pointerId);
  };

  // DRAG MOVE
  const handlePointerMove = (e) => {
    if (!pointerActive.current) return;

    const distance = e.clientX - startX.current;

    dragDistance.current = distance;

    if (Math.abs(distance) > 8) {
      wasDragged.current = true;
    }

    let offset = distance;

    if (
      (index === 0 && distance > 0) ||
      (index === maxIndex && distance < 0)
    ) {
      offset = distance * 0.3;
    }

    setDragOffset(offset);
  };

  // DRAG END
  const handlePointerUp = (e) => {
    if (!pointerActive.current) return;

    const distance = dragDistance.current;

    const width = e.currentTarget.getBoundingClientRect().width;

    const threshold = Math.max(40, width * 0.12);

    if (Math.abs(distance) > threshold) {
      if (distance < 0) {
        next();
      } else {
        prev();
      }
    }

    pointerActive.current = false;

    setIsDragging(false);
    setDragOffset(0);
    dragDistance.current = 0;

    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  // DRAG CANCEL
  const handlePointerCancel = () => {
    pointerActive.current = false;
    wasDragged.current = false;

    setIsDragging(false);
    setDragOffset(0);
    dragDistance.current = 0;
  };

  // PRODUCT NAVIGATION
  const handleProductClick = (productIndex) => {
    if (wasDragged.current) {
      wasDragged.current = false;
      return;
    }

    navigate(`/product/${productIndex}`);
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

        <div className="carousel-stage">

          <div
            className={`carousel-viewport ${isDragging ? "dragging" : ""}`}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerCancel}
          >

            <div
              className="carousel-track"
              style={{
                transform: `translateX(calc(-${index * (100 / visibleCards)}% + ${dragOffset}px))`,
              }}
            >

              {carouselCardsData.map((product, productIndex) => (

                <div
                  className="carousel-item"
                  key={productIndex}
                >

                  <ProductCard
                    image={product.image}
                    hoverImage={product.hoverImage}
                    productType={product.productType}
                    name={product.name}
                    price={product.price}
                    onClick={() => handleProductClick(productIndex)}
                  />

                </div>

              ))}

            </div>
          </div>

          {/* CONTROLS */}

          <div className="carousel-controls">

            <div className="carousel-dots">

              {[0, 1, 2].map((dot) => (

                <button
                  key={dot}
                  className={`carousel-dot ${activeDot === dot ? "active" : ""}`}
                  onClick={() => goToDot(dot)}
                  aria-label={`Go to section ${dot + 1}`}
                />

              ))}

            </div>

            <div className="carousel-arrows">

              <button
                className="nav-btn"
                onClick={prev}
                disabled={index === 0}
                aria-label="Previous products"
              >
                <FaCircleChevronLeft />
              </button>

              <button
                className="nav-btn"
                onClick={next}
                disabled={index >= maxIndex}
                aria-label="Next products"
              >
                <FaCircleChevronRight />
              </button>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default CarouselCards;
