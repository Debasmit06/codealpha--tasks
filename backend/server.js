const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());
app.use('/images', express.static(path.join(__dirname, '../images')));

// Product data
const products = [
  {
    id: 1,
    name: "Urban Sneakers",
    price: 79.99,
    category: "Footwear",
    description: "Lightweight everyday sneakers with breathable knit upper.",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400",
  },
  {
    id: 2,
    name: "Denim Jacket",
    price: 129.99,
    category: "Apparel",
    description: "A modern fit denim jacket with a soft brushed finish.",
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400",
  },
  {
    id: 3,
    name: "Noise-Cancelling Headphones",
    price: 199.99,
    category: "Electronics",
    description: "Premium sound with active noise cancellation and long battery life.",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400",
  },
  {
    id: 4,
    name: "Classic Watch",
    price: 149.99,
    category: "Accessories",
    description: "Minimalist design watch with stainless steel casing.",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400",
  },
  {
    id: 5,
    name: "Cotton Hoodie",
    price: 59.99,
    category: "Apparel",
    description: "Soft brushed hoodie with relaxed fit for cooler evenings.",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400",
  },
  {
    id: 6,
    name: "Wireless Charger",
    price: 39.99,
    category: "Electronics",
    description: "Fast-charging pad for Qi-enabled phones and earbuds.",
    image: "images.wirelesscharger.jpg",
  },
  {
    id: 7,
    name: "Air Pods",
    price: 50.00,
    category: "Electronics",
    description: "Wireless earbuds with premium sound quality and noise isolation.",
    image: "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=400",
  },
  {
    id: 8,
    name: "Running Shoes",
    price: 89.99,
    category: "Footwear",
    description: "High-performance running shoes with advanced cushioning technology.",
    image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=400",
  },
  {
    id: 9,
    name: "Leather Boots",
    price: 159.99,
    category: "Footwear",
    description: "Classic leather boots perfect for any occasion.",
    image: "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=400",
  },
  {
    id: 10,
    name: "Summer Dress",
    price: 79.99,
    category: "Apparel",
    description: "Light and breezy summer dress with floral patterns.",
    image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400",
  },
  {
    id: 11,
    name: "Casual T-Shirt",
    price: 24.99,
    category: "Apparel",
    description: "Comfortable cotton t-shirt for everyday wear.",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400",
  },
  {
    id: 12,
    name: "Winter Coat",
    price: 199.99,
    category: "Apparel",
    description: "Warm and stylish winter coat with fur-lined hood.",
    image: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=400",
  },
  {
    id: 13,
    name: "Smartphone",
    price: 699.99,
    category: "Electronics",
    description: "Latest smartphone with advanced camera and fast processor.",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400",
  },
  {
    id: 14,
    name: "Laptop",
    price: 999.99,
    category: "Electronics",
    description: "Powerful laptop for work and entertainment.",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400",
  },
  {
    id: 15,
    name: "Bluetooth Speaker",
    price: 79.99,
    category: "Electronics",
    description: "Portable Bluetooth speaker with excellent sound quality.",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400",
  },
  {
    id: 16,
    name: "Leather Wallet",
    price: 49.99,
    category: "Accessories",
    description: "Genuine leather wallet with multiple card slots.",
    image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=400",
  },
  {
    id: 17,
    name: "Sunglasses",
    price: 89.99,
    category: "Accessories",
    description: "Stylish sunglasses with UV protection.",
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400",
  },
  {
    id: 18,
    name: "Garden Hose",
    price: 29.99,
    category: "Home & Garden",
    description: "Durable garden hose for watering plants and lawn.",
    image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400",
  },
  {
    id: 19,
    name: "Indoor Plant",
    price: 24.99,
    category: "Home & Garden",
    description: "Beautiful indoor plant to brighten up your space.",
    image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=400",
  },
  {
    id: 20,
    name: "Throw Pillow",
    price: 19.99,
    category: "Home & Garden",
    description: "Soft and comfortable throw pillow for your couch.",
    image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=400",
  },
  {
    id: 21,
    name: "Yoga Mat",
    price: 39.99,
    category: "Sports & Outdoors",
    description: "Non-slip yoga mat for comfortable workouts.",
    image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400",
  },
  {
    id: 22,
    name: "Camping Tent",
    price: 149.99,
    category: "Sports & Outdoors",
    description: "Waterproof camping tent for outdoor adventures.",
    image: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=400",
  },
  {
    id: 23,
    name: "Dumbbells Set",
    price: 79.99,
    category: "Sports & Outdoors",
    description: "Adjustable dumbbells for home workouts.",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400",
  },
  {
    id: 24,
    name: "Face Moisturizer",
    price: 34.99,
    category: "Beauty & Personal Care",
    description: "Hydrating face moisturizer for all skin types.",
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400",
  },
  {
    id: 25,
    name: "Shampoo",
    price: 12.99,
    category: "Beauty & Personal Care",
    description: "Gentle shampoo for healthy, shiny hair.",
    image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=400",
  },
  {
    id: 26,
    name: "Perfume",
    price: 59.99,
    category: "Beauty & Personal Care",
    description: "Elegant perfume with a long-lasting fragrance.",
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=400",
  },
  {
    id: 27,
    name: "Fiction Novel",
    price: 14.99,
    category: "Books",
    description: "Bestselling fiction novel with an engaging storyline.",
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400",
  },
  {
    id: 28,
    name: "Cookbook",
    price: 24.99,
    category: "Books",
    description: "Delicious recipes for home cooking enthusiasts.",
    image: "https://images.unsplash.com/photo-1466637574441-749b8f19452f?w=400",
  },
  {
    id: 29,
    name: "Self-Help Book",
    price: 16.99,
    category: "Books",
    description: "Inspiring self-help book for personal growth.",
    image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400",
  },
  {
    id: 30,
    name: "Board Game",
    price: 39.99,
    category: "Toys & Games",
    description: "Fun board game for family entertainment.",
    image: "https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?w=400",
  },
  {
    id: 31,
    name: "Building Blocks",
    price: 29.99,
    category: "Toys & Games",
    description: "Creative building blocks for imaginative play.",
    image: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=400",
  },
  {
    id: 32,
    name: "Puzzle Set",
    price: 19.99,
    category: "Toys & Games",
    description: "Challenging puzzle set for brain-teasing fun.",
    image: "https://images.unsplash.com/photo-1494059980473-813e73d82709?w=400",
  },
];

// Get all categories
app.get('/api/categories', (req, res) => {
  const categories = ["All", ...new Set(products.map((p) => p.category))];
  res.json(categories);
});

// Get all products
app.get('/api/products', (req, res) => {
  res.json(products);
});

// Get products by category
app.get('/api/products/category/:category', (req, res) => {
  const { category } = req.params;
  if (category === 'All') {
    return res.json(products);
  }
  const filtered = products.filter(p => p.category === category);
  res.json(filtered);
});

// Search products
app.get('/api/products/search', (req, res) => {
  const { q } = req.query;
  if (!q) return res.json(products);
  
  const searchTerm = q.toLowerCase();
  const filtered = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm) ||
    p.description.toLowerCase().includes(searchTerm)
  );
  res.json(filtered);
});

// Get single product
app.get('/api/products/:id', (req, res) => {
  const { id } = req.params;
  const product = products.find(p => p.id === parseInt(id));
  if (!product) {
    return res.status(404).json({ message: 'Product not found' });
  }
  res.json(product);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});