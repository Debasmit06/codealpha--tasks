document.addEventListener("DOMContentLoaded", () => {
  const products = [
    {
      id: 1,
      name: "Urban Sneakers",
      price: 79.99,
      category: "Footwear",
      description: "Lightweight everyday sneakers with breathable knit upper.",
      image: "images/WhatsApp Image 2026-04-12 at 10.59.40 AM.jpeg",
    },
    {
      id: 2,
      name: "Denim Jacket",
      price: 129.99,
      category: "Apparel",
      description: "A modern fit denim jacket with a soft brushed finish.",
      image: "images/denimjacket.jpeg",
    },
    {
      id: 3,
      name: "Noise-Cancelling Headphones",
      price: 199.99,
      category: "Electronics",
      description: "Premium sound with active noise cancellation and long battery life.",
      image: "images/noisecancelheadphone.jpg",
    },
    {
      id: 4,
      name: "Classic Watch",
      price: 149.99,
      category: "Accessories",
      description: "Minimalist design watch with stainless steel casing.",
      image: "images/classicwatch.jpg",
    },
    {
      id: 5,
      name: "Cotton Hoodie",
      price: 59.99,
      category: "Apparel",
      description: "Soft brushed hoodie with relaxed fit for cooler evenings.",
      image: "images/cottonhoodie.jpeg",
    },
    {
      id: 6,
      name: "Wireless Charger",
      price: 39.99,
      category: "Electronics",
      description: "Fast-charging pad for Qi-enabled phones and earbuds.",
      image: "images/wirelesscharger.jpg",
    },
    {
      id: 7,
      name: "Ear Pods",
      price: 50.00,
      category: "Electronics",
      description: "Wireless earbuds with premium sound quality and noise isolation.",
      image:"images/airpods.jpeg",
    },
    // New Footwear Products
    {
      id: 8,
      name: "Running Shoes",
      price: 89.99,
      category: "Footwear",
      description: "High-performance running shoes with advanced cushioning technology.",
      image: "images/runningshoes.jpg",
    },
    {
      id: 9,
      name: "Leather Boots",
      price: 159.99,
      category: "Footwear",
      description: "Classic leather boots perfect for any occasion.",
      image: "images/leathershoe.jpg",
    },
    // New Apparel Products
    {
      id: 10,
      name: "Summer Dress",
      price: 79.99,
      category: "Apparel",
      description: "Light and breezy summer dress with floral patterns.",
      image: "images/summerdress.jpg",
    },
    {
      id: 11,
      name: "Casual T-Shirt",
      price: 24.99,
      category: "Apparel",
      description: "Comfortable cotton t-shirt for everyday wear.",
      image: "https://example.com/casual-tshirt.jpg",
    },
    {
      id: 12,
      name: "Winter Coat",
      price: 199.99,
      category: "Apparel",
      description: "Warm and stylish winter coat with fur-lined hood.",
      image: "https://example.com/winter-coat.jpg",
    },
    // New Electronics Products
    {
      id: 13,
      name: "Smartphone",
      price: 699.99,
      category: "Electronics",
      description: "Latest smartphone with advanced camera and fast processor.",
      image: "https://example.com/smartphone.jpg",
    },
    {
      id: 14,
      name: "Laptop",
      price: 999.99,
      category: "Electronics",
      description: "Powerful laptop for work and entertainment.",
      image: "https://example.com/laptop.jpg",
    },
    {
      id: 15,
      name: "Bluetooth Speaker",
      price: 79.99,
      category: "Electronics",
      description: "Portable Bluetooth speaker with excellent sound quality.",
      image: "https://example.com/bluetooth-speaker.jpg",
    },
    // New Accessories Products
    {
      id: 16,
      name: "Leather Wallet",
      price: 49.99,
      category: "Accessories",
      description: "Genuine leather wallet with multiple card slots.",
      image: "https://example.com/leather-wallet.jpg",
    },
    {
      id: 17,
      name: "Sunglasses",
      price: 89.99,
      category: "Accessories",
      description: "Stylish sunglasses with UV protection.",
      image: "https://example.com/sunglasses.jpg",
    },
    // New Category: Home & Garden
    {
      id: 18,
      name: "Garden Hose",
      price: 29.99,
      category: "Home & Garden",
      description: "Durable garden hose for watering plants and lawn.",
      image: "https://example.com/garden-hose.jpg",
    },
    {
      id: 19,
      name: "Indoor Plant",
      price: 24.99,
      category: "Home & Garden",
      description: "Beautiful indoor plant to brighten up your space.",
      image: "https://example.com/indoor-plant.jpg",
    },
    {
      id: 20,
      name: "Throw Pillow",
      price: 19.99,
      category: "Home & Garden",
      description: "Soft and comfortable throw pillow for your couch.",
      image: "https://example.com/throw-pillow.jpg",
    },
    // New Category: Sports & Outdoors
    {
      id: 21,
      name: "Yoga Mat",
      price: 39.99,
      category: "Sports & Outdoors",
      description: "Non-slip yoga mat for comfortable workouts.",
      image: "https://example.com/yoga-mat.jpg",
    },
    {
      id: 22,
      name: "Camping Tent",
      price: 149.99,
      category: "Sports & Outdoors",
      description: "Waterproof camping tent for outdoor adventures.",
      image: "https://example.com/camping-tent.jpg",
    },
    {
      id: 23,
      name: "Dumbbells Set",
      price: 79.99,
      category: "Sports & Outdoors",
      description: "Adjustable dumbbells for home workouts.",
      image: "https://example.com/dumbbells.jpg",
    },
    // New Category: Beauty & Personal Care
    {
      id: 24,
      name: "Face Moisturizer",
      price: 34.99,
      category: "Beauty & Personal Care",
      description: "Hydrating face moisturizer for all skin types.",
      image: "https://example.com/face-moisturizer.jpg",
    },
    {
      id: 25,
      name: "Shampoo",
      price: 12.99,
      category: "Beauty & Personal Care",
      description: "Gentle shampoo for healthy, shiny hair.",
      image: "https://example.com/shampoo.jpg",
    },
    {
      id: 26,
      name: "Perfume",
      price: 59.99,
      category: "Beauty & Personal Care",
      description: "Elegant perfume with a long-lasting fragrance.",
      image: "https://example.com/perfume.jpg",
    },
    // New Category: Books
    {
      id: 27,
      name: "Fiction Novel",
      price: 14.99,
      category: "Books",
      description: "Bestselling fiction novel with an engaging storyline.",
      image: "https://example.com/fiction-novel.jpg",
    },
    {
      id: 28,
      name: "Cookbook",
      price: 24.99,
      category: "Books",
      description: "Delicious recipes for home cooking enthusiasts.",
      image: "https://example.com/cookbook.jpg",
    },
    {
      id: 29,
      name: "Self-Help Book",
      price: 16.99,
      category: "Books",
      description: "Inspiring self-help book for personal growth.",
      image: "https://example.com/self-help-book.jpg",
    },
    // New Category: Toys & Games
    {
      id: 30,
      name: "Board Game",
      price: 39.99,
      category: "Toys & Games",
      description: "Fun board game for family entertainment.",
      image: "https://example.com/board-game.jpg",
    },
    {
      id: 31,
      name: "Building Blocks",
      price: 29.99,
      category: "Toys & Games",
      description: "Creative building blocks for imaginative play.",
      image: "https://example.com/building-blocks.jpg",
    },
    {
      id: 32,
      name: "Puzzle Set",
      price: 19.99,
      category: "Toys & Games",
      description: "Challenging puzzle set for brain-teasing fun.",
      image: "https://example.com/puzzle-set.jpg",
    },
  ];

  const cart = [];
  let activeCategory = "All";
  let searchTerm = "";

  const productList = document.getElementById("product-list");
  const cartItems = document.getElementById("cart-items");
  const emptyCartMessage = document.getElementById("empty-cart");
  const cartTotalMessage = document.getElementById("cart-total");
  const totalPriceDisplay = document.getElementById("total-price");
  const checkOutBtn = document.getElementById("checkout-btn");
  const clearCartBtn = document.getElementById("clear-cart-btn");
  const categoryFilters = document.getElementById("category-filters");
  const searchInput = document.getElementById("search-input");
  const cartStatus = document.getElementById("cart-status");
  const cartCount = document.getElementById("cart-count");
  const headerCartCount = document.getElementById("header-cart-count");
  const headerCartTotal = document.getElementById("header-cart-total");
  const headerCheckoutBtn = document.getElementById("header-checkout-btn");

  const categories = ["All", ...new Set(products.map((product) => product.category))];

  function renderCategories() {
    categoryFilters.innerHTML = "";
    categories.forEach((category) => {
      const button = document.createElement("button");
      button.textContent = category;
      button.dataset.category = category;
      button.classList.toggle("active", activeCategory === category);
      categoryFilters.appendChild(button);
    });
  }

  function renderProducts() {
    const filteredProducts = products.filter((product) => {
      const matchesCategory = activeCategory === "All" || product.category === activeCategory;
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesCategory && matchesSearch;
    });

    productList.innerHTML = "";

    if (!filteredProducts.length) {
      productList.innerHTML = "<p class='empty-cart'>No products found for this selection.</p>";
      return;
    }

    filteredProducts.forEach((product) => {
      const productCard = document.createElement("article");
      productCard.classList.add("product-card");
      const productImage = product.image || "https://via.placeholder.com/300x200?text=No+Image";
      productCard.innerHTML = `
        <img src="${productImage}" alt="${product.name}" class="product-image" />
        <div class="product-top">
          <div>
            <p class="product-category">${product.category}</p>
            <h3 class="product-title">${product.name}</h3>
          </div>
          <div class="product-price">$${product.price.toFixed(2)}</div>
        </div>
        <p class="product-description">${product.description}</p>
        <div class="product-footer">
          <button class="btn add-button" data-id="${product.id}">Add to cart</button>
        </div>
      `;
      productList.appendChild(productCard);
    });
  }

  function updateCartSummary() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + item.quantity * item.product.price, 0);

    cartCount.textContent = totalItems;
    totalPriceDisplay.textContent = `$${totalPrice.toFixed(2)}`;
    cartStatus.textContent = totalItems ? `${totalItems} item${totalItems > 1 ? "s" : ""} in your cart` : "Your cart is waiting for items.";

    // Update header cart
    headerCartCount.textContent = `${totalItems} item${totalItems !== 1 ? "s" : ""}`;
    headerCartTotal.textContent = `$${totalPrice.toFixed(2)}`;

    cartTotalMessage.classList.toggle("hidden", totalItems === 0);
  }

  function renderCart() {
    cartItems.innerHTML = "";
    if (cart.length === 0) {
      emptyCartMessage.classList.remove("hidden");
    } else {
      emptyCartMessage.classList.add("hidden");
      cart.forEach((cartEntry) => {
        const itemRow = document.createElement("div");
        itemRow.classList.add("cart-item");
        itemRow.innerHTML = `
          <div class="cart-item-row">
            <div>
              <p class="cart-item-title">${cartEntry.product.name}</p>
              <div class="cart-item-meta">$${cartEntry.product.price.toFixed(2)} each</div>
            </div>
            <button class="remove-item" data-id="${cartEntry.product.id}">Remove</button>
          </div>
          <div class="cart-item-meta">
            <div class="quantity-control">
              <button class="decrease" data-id="${cartEntry.product.id}">−</button>
              <span>${cartEntry.quantity}</span>
              <button class="increase" data-id="${cartEntry.product.id}">+</button>
            </div>
            <span><strong>Total:</strong> $${(cartEntry.product.price * cartEntry.quantity).toFixed(2)}</span>
          </div>
        `;
        cartItems.appendChild(itemRow);
      });
    }

    updateCartSummary();
  }

  function addToCart(productId) {
    const product = products.find((item) => item.id === productId);
    const existingEntry = cart.find((entry) => entry.product.id === productId);

    if (existingEntry) {
      existingEntry.quantity += 1;
    } else {
      cart.push({ product, quantity: 1 });
    }

    renderCart();
  }

  function changeQuantity(productId, delta) {
    const entry = cart.find((item) => item.product.id === productId);
    if (!entry) return;

    entry.quantity += delta;
    if (entry.quantity <= 0) {
      const index = cart.indexOf(entry);
      cart.splice(index, 1);
    }
    renderCart();
  }

  function removeFromCart(productId) {
    const index = cart.findIndex((item) => item.product.id === productId);
    if (index !== -1) {
      cart.splice(index, 1);
      renderCart();
    }
  }

  categoryFilters.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    activeCategory = button.dataset.category;
    renderCategories();
    renderProducts();
  });

  searchInput.addEventListener("input", (event) => {
    searchTerm = event.target.value.trim();
    renderProducts();
  });

  productList.addEventListener("click", (event) => {
    const addBtn = event.target.closest("button[data-id]");
    if (!addBtn) return;
    const productId = parseInt(addBtn.dataset.id, 10);
    addToCart(productId);
  });

  cartItems.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    const productId = parseInt(button.dataset.id, 10);
    if (button.classList.contains("increase")) {
      changeQuantity(productId, 1);
    } else if (button.classList.contains("decrease")) {
      changeQuantity(productId, -1);
    } else if (button.classList.contains("remove-item")) {
      removeFromCart(productId);
    }
  });

  checkOutBtn.addEventListener("click", () => {
    if (!cart.length) return;
    alert(`Checkout successful! Total: ${totalPriceDisplay.textContent}`);
    cart.length = 0;
    renderCart();
  });

  headerCheckoutBtn.addEventListener("click", () => {
    if (!cart.length) return;
    alert(`Checkout successful! Total: ${headerCartTotal.textContent}`);
    cart.length = 0;
    renderCart();
  });

  clearCartBtn.addEventListener("click", () => {
    cart.length = 0;
    renderCart();
  });

  renderCategories();
  renderProducts();
  renderCart();
});
