import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const dummyProducts = [
  {
    id: 1,
    name: "Hiking Boots",
    image: "https://shorturl.at/sA4SZ",
    description: "Strong boots for mountain adventures",
    price: "UGX250,000",
    category: "Shoes"
  },
  {
    id: 2,
    name: "Backpack",
    image: "https://shorturl.at/OmLjx",
    description: "Light backpack for hiking",
    price: "UGX80,000",
    category: "Bags"
  },
  {
    id: 3,
    name: "Rain Jacket",
    image: "https://shorturl.at/DKjWn",
    description: "Keeps you dry when it rains",
    price: "UGX150,000",
    category: "Jackets"
  },
  {
    id: 4,
    name: "Sun Hat",
    image: "https://shorturl.at/gvmwD",
    description: "Protects your head from the sun",
    price: "UGX50,000",
    category: "Headgear"
  },
  {
    id: 5,
    name: "Climbing Gloves",
    image: "https://shorturl.at/WQrvI",
    description: "Helps you grip while climbing rocks",
    price: "UGX300,000",
    category: "Clothes"
  },
  {
    id: 6,
    name: "Gumboots",
    image: "https://tinyurl.com/3ktts6nc",
    description: "Helps you walk through boggy areas",
    price: "UGX500,000",
    category: "Shoes"
  },
  {
    id: 7,
    name: "HikingWatch",
    image: "https://m.media-amazon.com/images/I/61we9NlBYlL._AC_UY327_FMwebp_QL65_.jpg",
    description: "Helps you save maps and track your location",
    price: "UGX300,000",
    category: "Accessories"
  },
  {
    id: 8,
    name: "WaterproofTent",
    image: "https://shorturl.at/EtJdW",
    description: "Helps you rest comfortably in the wild",
    price: "UGX200,000",
    category: "Accessories"
  },
{
    id: 9,
    name: "FirstAid Kit",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSV5uAZfIJW2zefmDvxctbPFilUt2qvWgnFb9QD6g82si4rR84&s",
    description: "Helps you deal with minor injuries",
    price: "UGX100,000",
    category: "Accessories"
  },
{
    id: 10,
    name: "Compass",
    image: "https://shorturl.at/b7MmR",
    description: "Helps you navigate through the wilderness and mountains",
    price: "UGX25,000",
    category: "Accessories"
  },
];

function ProductsPage() {
  const navigate = useNavigate();
  const [products, setProducts] = useState(dummyProducts);
  const [category, setCategory] = useState("All");

  useEffect(() => {
    if (localStorage.getItem('loggedIn') !== 'true') {
      navigate('/login');
    }
  }, [navigate]);

  function handleCategoryChange(e) {
    setCategory(e.target.value);
  }

  const filteredProducts = category === "All"
    ? products
    : products.filter(product => product.category === category);

  return (
    <div>
      <h2>Products</h2>
      <select value={category} onChange={handleCategoryChange}>
        <option value="All">All</option>
        <option value="Shoes">Shoes</option>
        <option value="Bags">Bags</option>
        <option value="Jackets">Jackets</option>
        <option value="Headgear">Headgear</option>
        <option value="Clothes">Clothes</option>
        <option value="Accessories">Accessories</option>
      </select>
      <div style={{display: "flex", gap: "16px", flexWrap: "wrap"}}>
        {filteredProducts.map(product => (
          <div key={product.id} style={{border: "1px solid #ccc", padding: "8px", width: "150px"}}>
            <img src={product.image} alt={product.name} width={100} />
            <h3>{product.name}</h3>
            <p>{product.description}</p>
            <p>{product.price}</p>
            <p><b>{product.category}</b></p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductsPage;

