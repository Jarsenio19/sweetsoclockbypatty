
import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router';
import './ShopSection.css';

import ProductCard from '../../common/ProductCard/ProductCard';
import ShopSidebar from './ShopSidebar';

import { carouselCardsData } from '../../data/ProductData';

const ShopSection = () => {

  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const category = searchParams.get('category') || 'all';

  const [search, setSearch] = useState('');

  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedFlavors, setSelectedFlavors] = useState([]);

  // Update selected categories when URL changes
  useEffect(() => {
    setSelectedCategories(
      category === 'all' ? [] : [category.toUpperCase()]
    );
  }, [category]);

  // Filter products
  const filteredProducts = carouselCardsData.filter((product) => {

    // Search filter
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    // Normalize product categories
    const productCategories = Array.isArray(product.productType)
      ? product.productType
      : [product.productType];

    // Category filter
    const matchesCategory =
      selectedCategories.length === 0 ||
      selectedCategories.some((selectedCategory) =>
        productCategories.some(
          (type) =>
            type.toLowerCase() === selectedCategory.toLowerCase()
        )
      );

    // Flavor filter
    const matchesFlavor =
      selectedFlavors.length === 0 ||
      selectedFlavors.some((flavor) =>
        product.name.toLowerCase().includes(flavor.toLowerCase())
      );

    return matchesSearch && matchesCategory && matchesFlavor;
  });

  return (
    <section className="shop-contents">

      <ShopSidebar
        search={search}
        setSearch={setSearch}
        selectedCategories={selectedCategories}
        setSelectedCategories={setSelectedCategories}
        selectedFlavors={selectedFlavors}
        setSelectedFlavors={setSelectedFlavors}
        category={category}
      />

      <div className="shop-product-content">

        <div className="shop-product-grid">

          {filteredProducts.length > 0 ? (

            filteredProducts.map((product) => {

              const productIndex = carouselCardsData.indexOf(product);

              return (
                <ProductCard
                  key={productIndex}
                  image={product.image}
                  hoverImage={product.hoverImage}
                  productType={
                    Array.isArray(product.productType)
                      ? product.productType[0]
                      : product.productType
                  }
                  name={product.name}
                  price={product.price}
                  onClick={() => navigate(`/product/${productIndex}`)}
                />
              );
            })

          ) : (

            <div className="shop-no-products">
              <h3>No products found.</h3>
              <p>Try searching for another product.</p>
            </div>

          )}

        </div>

      </div>

    </section>
  );
};

export default ShopSection;
