import { useParams, Link } from "react-router-dom";
import { useContext } from "react";
import products from "../data/products";
import { CartContext } from "../context/CartContext";
import "../styles/ProductDetails.css";

function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useContext(CartContext);

  const product = products.find((item) => item.id === Number(id));

  if (!product) {
    return (
      <div className="page">
        <h1>Product not found</h1>
        <Link to="/products">Back to products</Link>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="card-box product-details">
        <img src={product.image} alt={product.name} style={{ width: "100%" }} />

        <h1>{product.name}</h1>
        <p>{product.description}</p>

        <p>Category: {product.category}</p>
        <p>Type: {product.type}</p>
        <p>Generation: {product.generation}</p>

        <h2>${product.price.toFixed(2)}</h2>

        <button className="btn-main" onClick={() => addToCart(product)}>
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default ProductDetails;