import { Link } from "react-router-dom";
import { useContext, useEffect } from "react";
import { CartContext } from "../context/CartContext";

function Confirmation() {
  const { clearCart } = useContext(CartContext);

  useEffect(() => {
    clearCart();
  }, []);

  return (
    <div className="page">
      <div className="card-box">
        <h1>Order Confirmed!</h1>
        <p>
          Thank you for shopping with PokéFinds. Your trainer package is being
          prepared.
        </p>

        <Link to="/survey">
          <button className="btn-main">Share Your Feedback</button>
        </Link>
      </div>
    </div>
  );
}

export default Confirmation;