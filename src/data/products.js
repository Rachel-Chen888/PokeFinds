const products = [
  {
    id: 1,
    name: "Pikachu Plush",
    category: "Plushie",
    type: "Electric",
    generation: "Gen 1",
    price: 24.99,
    image: "https://via.placeholder.com/300x220?text=Pikachu+Plush",
    description: "A soft Pikachu plush perfect for any trainer."
  },
  {
    id: 2,
    name: "Jolteon Figure",
    category: "Figure",
    type: "Electric",
    generation: "Gen 1",
    price: 39.99,
    image: "https://via.placeholder.com/300x220?text=Jolteon+Figure",
    description: "A collectible Jolteon figure with an energetic pose."
  },
  {
    id: 3,
    name: "Pichu Trading Card",
    category: "Cards",
    type: "Electric",
    generation: "Gen 2",
    price: 7.99,
    image: "https://via.placeholder.com/300x220?text=Pichu+Card",
    description: "A collectible Pichu trading card for Electric-type fans."
  },
  {
    id: 4,
    name: "Pikachu Hoodie",
    category: "Clothing",
    type: "Electric",
    generation: "Gen 1",
    price: 44.99,
    image: "https://via.placeholder.com/300x220?text=Pikachu+Hoodie",
    description: "A cozy hoodie inspired by Pikachu's iconic colors."
  },

  {
    id: 5,
    name: "Bulbasaur Plush",
    category: "Plushie",
    type: "Grass",
    generation: "Gen 1",
    price: 22.99,
    image: "https://via.placeholder.com/300x220?text=Bulbasaur+Plush",
    description: "A soft Bulbasaur plush with a calm Grass-type design."
  },
  {
    id: 6,
    name: "Chikorita Figure",
    category: "Figure",
    type: "Grass",
    generation: "Gen 2",
    price: 32.99,
    image: "https://via.placeholder.com/300x220?text=Chikorita+Figure",
    description: "A bright Chikorita figure for Gen 2 collectors."
  },
  {
    id: 7,
    name: "Chikorita Trading Card",
    category: "Cards",
    type: "Grass",
    generation: "Gen 2",
    price: 6.99,
    image: "https://via.placeholder.com/300x220?text=Chikorita+Card",
    description: "A collectible Chikorita trading card."
  },
  {
    id: 8,
    name: "Bulbasaur T-Shirt",
    category: "Clothing",
    type: "Grass",
    generation: "Gen 1",
    price: 27.99,
    image: "https://via.placeholder.com/300x220?text=Bulbasaur+Shirt",
    description: "A comfortable T-shirt inspired by Bulbasaur."
  },

  {
    id: 9,
    name: "Charmander Plush",
    category: "Plushie",
    type: "Fire",
    generation: "Gen 1",
    price: 25.99,
    image: "https://via.placeholder.com/300x220?text=Charmander+Plush",
    description: "A warm Charmander plush for Fire-type fans."
  },
  {
    id: 10,
    name: "Charizard Figure",
    category: "Figure",
    type: "Fire",
    generation: "Gen 1",
    price: 49.99,
    image: "https://via.placeholder.com/300x220?text=Charizard+Figure",
    description: "A premium Charizard figure for serious collectors."
  },
  {
    id: 11,
    name: "Cyndaquil Trading Card",
    category: "Cards",
    type: "Fire",
    generation: "Gen 2",
    price: 8.99,
    image: "https://via.placeholder.com/300x220?text=Cyndaquil+Card",
    description: "A collectible Cyndaquil trading card."
  },
  {
    id: 12,
    name: "Cyndaquil Hoodie",
    category: "Clothing",
    type: "Fire",
    generation: "Gen 2",
    price: 42.99,
    image: "https://via.placeholder.com/300x220?text=Cyndaquil+Hoodie",
    description: "A cozy hoodie inspired by Cyndaquil's warm flame."
  },

  {
    id: 13,
    name: "Squirtle Plush",
    category: "Plushie",
    type: "Water",
    generation: "Gen 1",
    price: 23.99,
    image: "https://via.placeholder.com/300x220?text=Squirtle+Plush",
    description: "A cuddly Squirtle plush for Water-type fans."
  },
  {
    id: 14,
    name: "Lapras Figure",
    category: "Figure",
    type: "Water",
    generation: "Gen 1",
    price: 36.99,
    image: "https://via.placeholder.com/300x220?text=Lapras+Figure",
    description: "A detailed Lapras figure inspired by ocean adventures."
  },
  {
    id: 15,
    name: "Totodile Trading Card",
    category: "Cards",
    type: "Water",
    generation: "Gen 2",
    price: 7.99,
    image: "https://via.placeholder.com/300x220?text=Totodile+Card",
    description: "A collectible Totodile trading card."
  },
  {
    id: 16,
    name: "Totodile T-Shirt",
    category: "Clothing",
    type: "Water",
    generation: "Gen 2",
    price: 29.99,
    image: "https://via.placeholder.com/300x220?text=Totodile+Shirt",
    description: "A comfortable T-shirt inspired by Totodile."
  },

  {
    id: 17,
    name: "Eevee Plush",
    category: "Plushie",
    type: "Normal",
    generation: "Gen 1",
    price: 24.99,
    image: "https://via.placeholder.com/300x220?text=Eevee+Plush",
    description: "An adorable Eevee plush for any collection."
  },
  {
    id: 18,
    name: "Snorlax Figure",
    category: "Figure",
    type: "Normal",
    generation: "Gen 1",
    price: 37.99,
    image: "https://via.placeholder.com/300x220?text=Snorlax+Figure",
    description: "A relaxing Snorlax figure for your display shelf."
  },
  {
    id: 19,
    name: "Teddiursa Trading Card",
    category: "Cards",
    type: "Normal",
    generation: "Gen 2",
    price: 6.99,
    image: "https://via.placeholder.com/300x220?text=Teddiursa+Card",
    description: "A collectible Teddiursa trading card."
  },
  {
    id: 20,
    name: "Eevee Pajama Set",
    category: "Clothing",
    type: "Normal",
    generation: "Gen 1",
    price: 34.99,
    image: "https://via.placeholder.com/300x220?text=Eevee+Pajamas",
    description: "A comfortable Eevee pajama set for cozy nights."
  }
];

export default products;