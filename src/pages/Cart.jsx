import { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import CartItem from "../components/CartItem";
import "../styles/Cart.css";

function Cart() {
  const { cart, getCartTotal } = useContext(CartContext);

  return (
    <div className="page">
      <h1>Your Cart</h1>

      {cart.length === 0 ? (
        <div>
          <p>Your cart is empty.</p>
          <Link to="/products">
            <button className="btn-main">Browse Products</button>
          </Link>
        </div>
      ) : (
        <>
          <div className="cart-list">
            {cart.map((item) => (
              <CartItem key={item.id} item={item} />
            ))}
          </div>

          <h2>Total: ${getCartTotal().toFixed(2)}</h2>

          <Link to="/checkout">
            <button className="btn-main">Continue to Checkout</button>
          </Link>
        </>
      )}
    </div>
  );
}

export default Cart;