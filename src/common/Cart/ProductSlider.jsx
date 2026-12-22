import ProductItem from "./ProductItem";
import "./ProductSlider.css";

const ProductSlider = ({ products }) => {

  return (
    <div className="products-slider">

      {products.map((product) => (
        <ProductItem
          key={product.name}
          product={product}
        />
      ))}

    </div>
  );
};

export default ProductSlider;