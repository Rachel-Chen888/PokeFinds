import { Link } from "react-router-dom";
import "../styles/Home.css";

function Home() {
  return (
    <div className="home-page">
      <section className="hero">
        <h1>Welcome to PokéFinds</h1>
        <p>
          Discover plushies, figures, clothing, and accessories inspired by your
          favourite Pokémon adventures.
        </p>

        <Link to="/products">
          <button className="btn-main">Start Shopping</button>
        </Link>
      </section>

      <section className="deal-section">
        <h2>Trainer Special!</h2>
        <p>Get ready for your next adventure with selected items under $20.</p>
      </section>
    </div>
  );
}

export default Home;