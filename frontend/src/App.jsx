import { useState, useEffect } from 'react'

function App() {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [activeCategory, setActiveCategory] = useState('All')
  const [searchTerm, setSearchTerm] = useState('')
  const [cart, setCart] = useState([])
  const [cartOpen, setCartOpen] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchCategories()
    fetchProducts()
  }, [])

  useEffect(() => {
    if (activeCategory === 'All') {
      fetchProducts()
    } else {
      fetchProductsByCategory(activeCategory)
    }
  }, [activeCategory])

  const fetchCategories = async () => {
    try {
      const res = await fetch('/api/categories')
      const data = await res.json()
      setCategories(data)
    } catch (error) {
      console.error('Error fetching categories:', error)
    }
  }

  const fetchProducts = async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/products')
      const data = await res.json()
      setProducts(data)
    } catch (error) {
      console.error('Error fetching products:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchProductsByCategory = async (category) => {
    setLoading(true)
    try {
      const res = await fetch(`/api/products/category/${category}`)
      const data = await res.json()
      setProducts(data)
    } catch (error) {
      console.error('Error fetching products:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = async (e) => {
    const term = e.target.value
    setSearchTerm(term)
    if (term) {
      setLoading(true)
      try {
        const res = await fetch(`/api/products/search?q=${term}`)
        const data = await res.json()
        setProducts(data)
      } catch (error) {
        console.error('Error searching:', error)
      } finally {
        setLoading(false)
      }
    } else {
      fetchProducts()
    }
  }

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id)
      if (existing) {
        return prev.map(item => 
          item.id === product.id 
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }
      return [...prev, { ...product, quantity: 1 }]
    })
  }

  const removeFromCart = (productId) => {
    setCart(prev => prev.filter(item => item.id !== productId))
  }

  const updateQuantity = (productId, delta) => {
    setCart(prev => prev.map(item => {
      if (item.id === productId) {
        const newQty = item.quantity + delta
        if (newQty <= 0) {
          return null
        }
        return { ...item, quantity: newQty }
      }
      return item
    }).filter(item => item !== null))
  }

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <div className="logo">
            <span className="logo-icon">🛒</span>
            <h1>ShopHub</h1>
          </div>
          <div className="cart-icon" onClick={() => setCartOpen(!cartOpen)}>
            <span>🛍️</span>
            <span className="cart-badge">{cartCount}</span>
          </div>
        </div>
      </header>

      <main className="main">
        <section className="hero">
          <h2>Discover Amazing Products</h2>
          <p>Browse our curated collection of premium items</p>
        </section>

        <section className="filters">
          <div className="category-filters">
            {categories.map(cat => (
              <button
                key={cat}
                className={`filter-btn ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="search-box">
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={handleSearch}
            />
          </div>
        </section>

        <section className="products-section">
          <div className="products-grid">
            {loading ? (
              <div className="loading">Loading products...</div>
            ) : products.length === 0 ? (
              <div className="no-products">No products found</div>
            ) : (
              products.map(product => (
                <div key={product.id} className="product-card">
                  <div className="product-image">
                    <img src={product.image} alt={product.name} />
                  </div>
                  <div className="product-info">
                    <span className="product-category">{product.category}</span>
                    <h3>{product.name}</h3>
                    <p className="product-description">{product.description}</p>
                    <div className="product-footer">
                      <span className="product-price">${product.price.toFixed(2)}</span>
                      <button className="add-btn" onClick={() => addToCart(product)}>
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>
      </main>

      <aside className={`cart-panel ${cartOpen ? 'open' : ''}`} id="cart-panel">
        <div className="cart-header">
          <h2>🛒 Shopping Cart</h2>
          <p>{cartCount} item{cartCount !== 1 ? 's' : ''} in cart</p>
        </div>
        
        {cart.length === 0 ? (
          <div className="cart-empty">
            <p>Your cart is empty</p>
            <span>Start shopping to add items</span>
          </div>
        ) : (
          <div className="cart-items">
            {cart.map(item => (
              <div key={item.id} className="cart-item">
                <img src={item.image} alt={item.name} />
                <div className="cart-item-info">
                  <h4>{item.name}</h4>
                  <span className="item-price">${item.price.toFixed(2)}</span>
                </div>
                <div className="cart-item-actions">
                  <button onClick={() => updateQuantity(item.id, -1)}>−</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, 1)}>+</button>
                  <button className="remove-btn" onClick={() => removeFromCart(item.id)}>🗑️</button>
                </div>
              </div>
            ))}
          </div>
        )}
        
        {cart.length > 0 && (
          <div className="cart-footer">
            <div className="cart-total">
              <span>Total</span>
              <strong>${cartTotal.toFixed(2)}</strong>
            </div>
            <button className="checkout-btn" onClick={() => {
              alert(`Order placed! Total: $${cartTotal.toFixed(2)}`)
              setCart([])
            }}>
              Checkout
            </button>
            <button className="clear-btn" onClick={() => setCart([])}>
              Clear Cart
            </button>
          </div>
        )}
      </aside>

      <footer className="footer">
        <p>© 2026 ShopHub. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App