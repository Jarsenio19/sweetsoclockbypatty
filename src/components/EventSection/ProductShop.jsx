
import React, { useMemo, useState } from "react";
import ProductBox from "./ProductBox";
import "./ProductShop.css";
import EventFooter from "./EventFooter";

const ProductShop = ({
  products = [],
  onProductClick,
}) => {
  const [search, setSearch] = useState("");
  const [priceFilter, setPriceFilter] = useState("all");
  const [sortBy, setSortBy] = useState("featured");

  // Convert price into a number
  const getPrice = (price) => {
    return Number(String(price).replace(/[^0-9.]/g, "")) || 0;
  };

  // Show only GIFTING products
  const giftingProducts = useMemo(() => {
    return products.filter((product) => {
      const types = Array.isArray(product.productType)
        ? product.productType
        : [product.productType];

      return types.includes("GIFTING");
    });
  }, [products]);

  // Search, filter and sort gifting products
  const filteredProducts = useMemo(() => {
    let result = [...giftingProducts];

    // SEARCH
    if (search.trim()) {
      result = result.filter((product) =>
        product.name
          ?.toLowerCase()
          .includes(search.toLowerCase())
      );
    }

    // PRICE FILTER
    if (priceFilter === "under20") {
      result = result.filter(
        (product) => getPrice(product.price) < 20
      );
    }

    if (priceFilter === "20to40") {
      result = result.filter((product) => {
        const price = getPrice(product.price);
        return price >= 20 && price <= 40;
      });
    }

    if (priceFilter === "over40") {
      result = result.filter(
        (product) => getPrice(product.price) > 40
      );
    }

    // SORT PRODUCTS
    if (sortBy === "lowToHigh") {
      result.sort(
        (a, b) => getPrice(a.price) - getPrice(b.price)
      );
    }

    if (sortBy === "highToLow") {
      result.sort(
        (a, b) => getPrice(b.price) - getPrice(a.price)
      );
    }

    if (sortBy === "name") {
      result.sort((a, b) =>
        a.name.localeCompare(b.name)
      );
    }

    return result;
  }, [giftingProducts, search, priceFilter, sortBy]);

  return (
    <section className="product-shop">
      <div className="container">

        {/* SHOP TOOLBAR */}
        <div className="product-shop-toolbar">

          {/* SEARCH */}
          <div className="shop-search">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m16 16 4 4" />
            </svg>

            <input
              type="text"
              placeholder="Search gifting products"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            {search && (
              <button
                type="button"
                className="clear-search"
                onClick={() => setSearch("")}
                aria-label="Clear search"
              >
                ×
              </button>
            )}
          </div>

          {/* PRICE FILTER */}
          <div className="shop-price-filter">
            <select
              value={priceFilter}
              onChange={(e) => setPriceFilter(e.target.value)}
              aria-label="Filter by price"
            >
              <option value="all">Price</option>
              <option value="under20">Under $20</option>
              <option value="20to40">$20 - $40</option>
              <option value="over40">Over $40</option>
            </select>
          </div>

          {/* SORT */}
          <div className="shop-sort">
            <label htmlFor="shop-sort-select">
              Sort by
            </label>

            <select
              id="shop-sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="featured">Featured gifts</option>
              <option value="lowToHigh">Price: Low to High</option>
              <option value="highToLow">Price: High to Low</option>
              <option value="name">Alphabetically</option>
            </select>
          </div>

        </div>

        {/* PRODUCT GRID */}
        <div className="product-shop-grid">

          {filteredProducts.length > 0 ? (
            filteredProducts.map((product, index) => (
              <ProductBox
                key={`${product.name}-${index}`}
                product={product}
                onProductClick={onProductClick}
              />
            ))
          ) : (
            <div className="product-shop-empty">
              <h3>No gifting products found</h3>
              <p>
                Try searching for another product.
              </p>
            </div>
          )}

        </div>

        <EventFooter />

      </div>
    </section>
  );
};

export default ProductShop;
