import { Link } from "react-router-dom";
import "../styles/Home.css";

function Home() {
  return (
    <div className="home-page">
      <section className="hero">
        <h1>Welcome to PokéFinds</h1>
        <p>
          Discover plushies, figures, clothing, and accessories inspired by your
          favourite Pokémon.
        </p>

        <Link to="/products">
          <button className="btn-main">Start Your Adventure</button>
        </Link>
      </section>

      <section className="deal-section">
        <h2>Trainer Special!</h2>
        <p>Buy 2 plushies and get 20% off!</p>
      </section>
    </div>
  );
}

export default Home;