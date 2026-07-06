import { Link } from "react-router-dom";
import { FaHome, FaStore, FaShoppingCart, FaComment } from "react-icons/fa";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import "../styles/Navbar.css";

function Navbar() {
  const { getCartCount } = useContext(CartContext);

  return (
    <nav className="site-navbar">
        <Link to="/" className="logo">
            PokéFinds
        </Link>

        <div className="nav-links">
            <Link to="/">
            <FaHome className="nav-icon" />
            <span className="nav-text">Home</span>
            </Link>

            <Link to="/products">
            <FaStore className="nav-icon" />
            <span className="nav-text">Shop</span>
            </Link>

            <Link to="/cart">
            <FaShoppingCart className="nav-icon" />
            <span className="nav-text">
                Cart ({getCartCount()})
            </span>

            <span className="cart-count-mobile">
                {getCartCount()}
            </span>
            </Link>

            <Link to="/survey">
            <FaComment className="nav-icon" />
            <span className="nav-text">Survey</span>
            </Link>
        </div>
    </nav>
  );
}

export default Navbar;