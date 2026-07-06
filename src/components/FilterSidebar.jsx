import "../styles/FilterSidebar.css";

function FilterSidebar({
  selectedCategories,
  setSelectedCategories,
  selectedTypes,
  setSelectedTypes,
  selectedGenerations,
  setSelectedGenerations,
  selectedPrice,
  setSelectedPrice
}) {
  function handleCheckbox(value, selectedValues, setSelectedValues) {
    if (selectedValues.includes(value)) {
      setSelectedValues(selectedValues.filter((item) => item !== value));
    } else {
      setSelectedValues([...selectedValues, value]);
    }
  }

  return (
    <aside className="filter-sidebar">
      <h3>Filter Products</h3>

      <div className="filter-group">
        <h4>Category</h4>
        {["Plushie", "Figure", "Clothing", "Cards"].map(
          (category) => (
            <label key={category}>
              <input
                type="checkbox"
                checked={selectedCategories.includes(category)}
                onChange={() =>
                  handleCheckbox(
                    category,
                    selectedCategories,
                    setSelectedCategories
                  )
                }
              />
              {category}
            </label>
          )
        )}
      </div>

      <div className="filter-group">
        <h4>Type</h4>
        {["Normal","Grass", "Fire", "Water", "Electric"].map((type) => (
          <label key={type}>
            <input
              type="checkbox"
              checked={selectedTypes.includes(type)}
              onChange={() =>
                handleCheckbox(type, selectedTypes, setSelectedTypes)
              }
            />
            {type}
          </label>
        ))}
      </div>

      <div className="filter-group">
        <h4>Generation</h4>
        {["Gen 1", "Gen 2"].map((generation) => (
          <label key={generation}>
            <input
              type="checkbox"
              checked={selectedGenerations.includes(generation)}
              onChange={() =>
                handleCheckbox(
                  generation,
                  selectedGenerations,
                  setSelectedGenerations
                )
              }
            />
            {generation}
          </label>
        ))}
      </div>

      <div className="filter-group">
        <h4>Price</h4>

        <label>
          <input
            type="radio"
            name="price"
            checked={selectedPrice === ""}
            onChange={() => setSelectedPrice("")}
          />
          Any price
        </label>

        <label>
          <input
            type="radio"
            name="price"
            checked={selectedPrice === "under20"}
            onChange={() => setSelectedPrice("under20")}
          />
          Under $20
        </label>

        <label>
          <input
            type="radio"
            name="price"
            checked={selectedPrice === "20to40"}
            onChange={() => setSelectedPrice("20to40")}
          />
          $20 - $40
        </label>

        <label>
          <input
            type="radio"
            name="price"
            checked={selectedPrice === "over40"}
            onChange={() => setSelectedPrice("over40")}
          />
          Over $40
        </label>
      </div>
    </aside>
  );
}

export default FilterSidebar;