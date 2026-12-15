
import React, { useMemo, useState } from "react";
import ProductBox from "./ProductBox";
import ProductModal from "./ProductModal";

import "./ProductShop.css";

const ProductShop = ({
  products = [],
  onProductClick,
  productType = "GIFTING",
  limit,
}) => {
  const [search, setSearch] = useState("");
  const [priceFilter, setPriceFilter] = useState("all");
  const [sortBy, setSortBy] = useState("featured");

  // SELECTED PRODUCT FOR MODAL
  const [selectedProduct, setSelectedProduct] = useState(null);

  // CONVERT PRICE INTO A NUMBER
  const getPrice = (price) => {
    return Number(String(price).replace(/[^0-9.]/g, "")) || 0;
  };

  // FORMAT PRICE
  const formatPrice = (price) => {
    return `$${getPrice(price).toFixed(2)}`;
  };

  // OPEN PRODUCT MODAL
  const handleProductClick = (product) => {
    setSelectedProduct(product);

    // Preserve existing parent callback
    onProductClick?.(product);
  };

  // CLOSE PRODUCT MODAL
  const handleCloseModal = () => {
    setSelectedProduct(null);
  };

  // ADD TO CART
  const handleAddToCart = (product) => {
    console.log("Added to cart:", product);

    // Connect your existing cart functionality here.
  };

  // FILTER PRODUCTS BY TYPE
  const categoryProducts = useMemo(() => {
    return products.filter((product) => {
      const types = Array.isArray(product.productType)
        ? product.productType
        : [product.productType];

      return types.includes(productType);
    });
  }, [products, productType]);

  // SEARCH, FILTER AND SORT
  const filteredProducts = useMemo(() => {
    let result = [...categoryProducts];

    // SEARCH
    if (search.trim()) {
      result = result.filter((product) =>
        product.name?.toLowerCase().includes(search.toLowerCase())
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

    // SORT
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
      result.sort((a, b) => a.name.localeCompare(b.name));
    }

    // LIMIT PRODUCTS
    if (typeof limit === "number") {
      result = result.slice(0, limit);
    }

    return result;

  }, [categoryProducts, search, priceFilter, sortBy, limit]);

  return (
    <>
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
                placeholder={`Search ${productType.toLowerCase()} products`}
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
                <option value="featured">Featured</option>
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
                  product={{
                    ...product,
                    price: formatPrice(product.price),
                  }}
                  onProductClick={() => handleProductClick(product)}
                />

              ))

            ) : (

              <div className="product-shop-empty">

                <h3>
                  No {productType.toLowerCase()} products found
                </h3>

                <p>
                  Try searching for another product.
                </p>

              </div>

            )}

          </div>

        </div>

      </section>

      {/* PRODUCT DETAILS MODAL */}
      <ProductModal
        isOpen={!!selectedProduct}
        product={
          selectedProduct
            ? {
              ...selectedProduct,
              price: formatPrice(selectedProduct.price),
            }
            : null
        }
        onClose={handleCloseModal}
        onAddToCart={handleAddToCart}
      />


    </>
  );
};

export default ProductShop;
