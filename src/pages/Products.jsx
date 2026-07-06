import { useState } from "react";
import products from "../data/products";
import ProductCard from "../components/ProductCard";
import FilterSidebar from "../components/FilterSidebar";
import "../styles/Products.css";

function Products() {
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedTypes, setSelectedTypes] = useState([]);
  const [selectedGenerations, setSelectedGenerations] = useState([]);
  const [selectedPrice, setSelectedPrice] = useState("");

  const filteredProducts = products.filter((product) => {
    const categoryMatch =
      selectedCategories.length === 0 ||
      selectedCategories.includes(product.category);

    const typeMatch =
      selectedTypes.length === 0 || selectedTypes.includes(product.type);

    const generationMatch =
      selectedGenerations.length === 0 ||
      selectedGenerations.includes(product.generation);

    const priceMatch =
      selectedPrice === "" ||
      (selectedPrice === "under20" && product.price < 20) ||
      (selectedPrice === "20to40" &&
        product.price >= 20 &&
        product.price <= 40) ||
      (selectedPrice === "over40" && product.price > 40);

    return categoryMatch && typeMatch && generationMatch && priceMatch;
  });

  return (
    <div className="page products-page">
      <h1>Shop Pokémon-Inspired Finds</h1>
      <p>
        Use the filters to narrow your search by category, type, generation, and
        price.
      </p>

      <div className="products-layout">
        <FilterSidebar
          selectedCategories={selectedCategories}
          setSelectedCategories={setSelectedCategories}
          selectedTypes={selectedTypes}
          setSelectedTypes={setSelectedTypes}
          selectedGenerations={selectedGenerations}
          setSelectedGenerations={setSelectedGenerations}
          selectedPrice={selectedPrice}
          setSelectedPrice={setSelectedPrice}
        />

        <section className="product-grid">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))
          ) : (
            <p>No products match your filters.</p>
          )}
        </section>
      </div>
    </div>
  );
}

export default Products;