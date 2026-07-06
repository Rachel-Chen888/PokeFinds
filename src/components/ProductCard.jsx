import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { typeColors } from "../utils/TypeColours";
import "../styles/ProductCard.css";

function ProductCard({ product }) {
  const { addToCart } = useContext(CartContext);

  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} />

      <h3>{product.name}</h3>

      <span
        className="type-badge"
        style={{
          backgroundColor: typeColors[product.type] || "#777"
        }}
      >
        {product.type}
      </span>

      <p>{product.category}</p>
      <p>{product.generation}</p>

      <p>
        <strong>${product.price.toFixed(2)}</strong>
      </p>

      <div className="product-buttons">
        <Link to={`/products/${product.id}`} className="details-link">
          View Details
        </Link>

        <button className="btn-main" onClick={() => addToCart(product)}>
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default ProductCard;