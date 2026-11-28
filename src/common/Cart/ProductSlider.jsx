
import ProductItem from "./ProductItem";

import "./ProductSlider.css";

const ProductSlider = ({ products, addToCart }) => {

  return (
    <div className="products-slider">

      {products.map((product) => (

        <ProductItem
          key={product.name}
          product={product}
          addToCart={addToCart}
        />

      ))}

    </div>
  );
};

export default ProductSlider;
