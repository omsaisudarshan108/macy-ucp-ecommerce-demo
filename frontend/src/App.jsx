import { useState, useEffect } from 'react'
import './App.css'
import { ShoppingBag, Tag, Truck, CreditCard, CheckCircle, Star, Plus, Minus, Trash2, Gift, Search, Sparkles, Home, Watch, Shirt, ShoppingCart, Baby, Heart } from 'lucide-react'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8182'

// Complete Macy's-style product catalog with categories
const PRODUCTS = {
  "Women's Clothing": [
    { id: 'womens_dress_floral', name: 'Floral Summer Dress', description: 'Light and breezy floral print perfect for warm days', price: 8900, image: '👗', category: "Women's Clothing", rating: 4.7, reviews: 156 },
    { id: 'womens_dress_cocktail', name: 'Elegant Cocktail Dress', description: 'Sophisticated evening dress for special occasions', price: 12900, image: '👗', category: "Women's Clothing", rating: 4.9, reviews: 203 },
    { id: 'womens_dress_maxi', name: 'Maxi Wrap Dress', description: 'Flowing maxi dress with flattering wrap silhouette', price: 9900, image: '👗', category: "Women's Clothing", rating: 4.6, reviews: 178 },
    { id: 'womens_blouse_silk', name: 'Silk Blouse', description: 'Luxurious silk blouse for office or evening', price: 6900, image: '👚', category: "Women's Clothing", rating: 4.8, reviews: 234 },
    { id: 'womens_sweater_cashmere', name: 'Cashmere Sweater', description: 'Soft cashmere perfect for layering', price: 14900, image: '🧶', category: "Women's Clothing", rating: 4.9, reviews: 312 },
    { id: 'womens_jeans_skinny', name: 'Skinny Jeans', description: 'Classic skinny fit in premium denim', price: 7900, image: '👖', category: "Women's Clothing", rating: 4.5, reviews: 445 },
    { id: 'womens_jacket_leather', name: 'Leather Jacket', description: 'Genuine leather moto jacket', price: 24900, image: '🧥', category: "Women's Clothing", rating: 4.8, reviews: 189 },
    { id: 'womens_coat_wool', name: 'Wool Peacoat', description: 'Classic wool peacoat for cold weather', price: 19900, image: '🧥', category: "Women's Clothing", rating: 4.7, reviews: 267 }
  ],
  "Men's Clothing": [
    { id: 'mens_shirt_dress', name: 'Dress Shirt', description: 'Crisp cotton dress shirt for business', price: 5900, image: '👔', category: "Men's Clothing", rating: 4.6, reviews: 234 },
    { id: 'mens_shirt_polo', name: 'Polo Shirt', description: 'Classic polo in pique cotton', price: 4900, image: '👕', category: "Men's Clothing", rating: 4.5, reviews: 378 },
    { id: 'mens_pants_chino', name: 'Chino Pants', description: 'Versatile chinos for work or weekend', price: 6900, image: '👖', category: "Men's Clothing", rating: 4.7, reviews: 412 },
    { id: 'mens_suit_navy', name: 'Navy Blue Suit', description: 'Sharp tailored suit for any occasion', price: 39900, image: '🤵', category: "Men's Clothing", rating: 4.9, reviews: 156 },
    { id: 'mens_sweater_vneck', name: 'V-Neck Sweater', description: 'Merino wool V-neck sweater', price: 7900, image: '🧶', category: "Men's Clothing", rating: 4.6, reviews: 289 },
    { id: 'mens_jacket_bomber', name: 'Bomber Jacket', description: 'Modern bomber in nylon', price: 12900, image: '🧥', category: "Men's Clothing", rating: 4.7, reviews: 198 },
    { id: 'mens_tie_silk', name: 'Silk Tie', description: 'Hand-finished silk tie', price: 3900, image: '👔', category: "Men's Clothing", rating: 4.8, reviews: 167 }
  ],
  "Jewelry & Watches": [
    { id: 'jewelry_necklace_gold', name: 'Gold Chain Necklace', description: '18K gold plated chain', price: 29900, image: '📿', category: "Jewelry & Watches", rating: 4.9, reviews: 112 },
    { id: 'jewelry_earrings_diamond', name: 'Diamond Stud Earrings', description: '1 carat total weight diamond studs', price: 149900, image: '💎', category: "Jewelry & Watches", rating: 5.0, reviews: 89 },
    { id: 'jewelry_bracelet_silver', name: 'Silver Charm Bracelet', description: 'Sterling silver with charms', price: 8900, image: '📿', category: "Jewelry & Watches", rating: 4.7, reviews: 203 },
    { id: 'jewelry_ring_engagement', name: 'Engagement Ring', description: 'Brilliant cut diamond engagement ring', price: 499900, image: '💍', category: "Jewelry & Watches", rating: 5.0, reviews: 67 },
    { id: 'jewelry_watch_womens', name: "Women's Watch", description: 'Swiss quartz movement with leather band', price: 19900, image: '⌚', category: "Jewelry & Watches", rating: 4.8, reviews: 234 },
    { id: 'jewelry_watch_mens', name: "Men's Watch", description: 'Automatic chronograph watch', price: 24900, image: '⌚', category: "Jewelry & Watches", rating: 4.9, reviews: 178 }
  ],
  "Beauty & Fragrance": [
    { id: 'beauty_perfume_floral', name: 'Floral Perfume', description: 'Romantic floral fragrance', price: 9900, image: '🌸', category: "Beauty & Fragrance", rating: 4.7, reviews: 345 },
    { id: 'beauty_perfume_woody', name: 'Woody Cologne', description: 'Masculine woody scent', price: 8900, image: '🌲', category: "Beauty & Fragrance", rating: 4.6, reviews: 267 },
    { id: 'beauty_skincare_serum', name: 'Anti-Aging Serum', description: 'Intensive anti-aging treatment', price: 6900, image: '💧', category: "Beauty & Fragrance", rating: 4.8, reviews: 423 },
    { id: 'beauty_skincare_moisturizer', name: 'Daily Moisturizer', description: 'Hydrating face cream', price: 3900, image: '🧴', category: "Beauty & Fragrance", rating: 4.6, reviews: 567 },
    { id: 'beauty_makeup_lipstick', name: 'Matte Lipstick', description: 'Long-lasting matte color', price: 2900, image: '💄', category: "Beauty & Fragrance", rating: 4.7, reviews: 489 },
    { id: 'beauty_makeup_foundation', name: 'Foundation', description: 'Full coverage liquid foundation', price: 4900, image: '💄', category: "Beauty & Fragrance", rating: 4.5, reviews: 612 }
  ],
  "Home & Bedding": [
    { id: 'home_bedding_sheets', name: 'Egyptian Cotton Sheets', description: '800 thread count luxury sheets', price: 12900, image: '🛏️', category: "Home & Bedding", rating: 4.9, reviews: 234 },
    { id: 'home_bedding_comforter', name: 'Down Comforter', description: 'Premium goose down comforter', price: 19900, image: '🛏️', category: "Home & Bedding", rating: 4.8, reviews: 189 },
    { id: 'home_towel_set', name: 'Luxury Towel Set', description: 'Plush cotton towel 6-piece set', price: 7900, image: '🧴', category: "Home & Bedding", rating: 4.7, reviews: 312 },
    { id: 'home_throw_blanket', name: 'Cashmere Throw Blanket', description: 'Soft cashmere throw', price: 14900, image: '🛋️', category: "Home & Bedding", rating: 4.9, reviews: 156 },
    { id: 'home_pillow_decorative', name: 'Decorative Pillow Set', description: 'Designer pillow collection', price: 5900, image: '🛋️', category: "Home & Bedding", rating: 4.6, reviews: 278 },
    { id: 'home_cookware_set', name: 'Stainless Steel Cookware Set', description: 'Professional 12-piece set', price: 29900, image: '🍳', category: "Home & Bedding", rating: 4.8, reviews: 345 },
    { id: 'home_dinnerware_set', name: 'Fine China Dinnerware Set', description: '16-piece porcelain set', price: 24900, image: '🍽️', category: "Home & Bedding", rating: 4.7, reviews: 167 },
    { id: 'home_cutlery_set', name: 'Premium Cutlery Set', description: 'Stainless steel 20-piece set', price: 9900, image: '🍴', category: "Home & Bedding", rating: 4.6, reviews: 234 }
  ],
  "Shoes": [
    { id: 'shoes_womens_heels', name: 'Classic Pumps', description: 'Timeless heel for any occasion', price: 10900, image: '👠', category: "Shoes", rating: 4.7, reviews: 289 },
    { id: 'shoes_womens_boots', name: 'Leather Ankle Boots', description: 'Versatile leather booties', price: 15900, image: '👢', category: "Shoes", rating: 4.8, reviews: 234 },
    { id: 'shoes_womens_sneakers', name: 'Designer Sneakers', description: 'Fashion-forward athletic style', price: 12900, image: '👟', category: "Shoes", rating: 4.6, reviews: 412 },
    { id: 'shoes_womens_sandals', name: 'Summer Sandals', description: 'Comfortable strappy sandals', price: 7900, image: '👡', category: "Shoes", rating: 4.5, reviews: 356 },
    { id: 'mens_shoes_oxford', name: 'Oxford Dress Shoes', description: 'Classic leather oxford', price: 12900, image: '👞', category: "Shoes", rating: 4.8, reviews: 267 },
    { id: 'shoes_mens_loafers', name: 'Leather Loafers', description: 'Slip-on comfort meets style', price: 11900, image: '👞', category: "Shoes", rating: 4.7, reviews: 198 },
    { id: 'shoes_mens_sneakers', name: 'Running Sneakers', description: 'Performance athletic shoes', price: 8900, image: '👟', category: "Shoes", rating: 4.6, reviews: 523 },
    { id: 'shoes_mens_boots', name: 'Chelsea Boots', description: 'Timeless leather boots', price: 17900, image: '🥾', category: "Shoes", rating: 4.9, reviews: 178 }
  ],
  "Handbags & Accessories": [
    { id: 'handbags_tote', name: 'Designer Tote Bag', description: 'Spacious leather tote', price: 34900, image: '👜', category: "Handbags & Accessories", rating: 4.9, reviews: 156 },
    { id: 'handbags_crossbody', name: 'Crossbody Bag', description: 'Compact crossbody style', price: 24900, image: '👜', category: "Handbags & Accessories", rating: 4.8, reviews: 234 },
    { id: 'handbags_clutch', name: 'Evening Clutch', description: 'Elegant clutch for evenings', price: 12900, image: '👛', category: "Handbags & Accessories", rating: 4.7, reviews: 189 },
    { id: 'handbags_backpack', name: 'Leather Backpack', description: 'Stylish and practical backpack', price: 19900, image: '🎒', category: "Handbags & Accessories", rating: 4.8, reviews: 312 },
    { id: 'handbags_wallet', name: 'Leather Wallet', description: 'Classic bifold wallet', price: 8900, image: '👛', category: "Handbags & Accessories", rating: 4.6, reviews: 445 }
  ],
  "Kids & Baby": [
    { id: 'kids_dress_party', name: 'Girls Party Dress', description: 'Adorable dress for special occasions', price: 5900, image: '👗', category: "Kids & Baby", rating: 4.8, reviews: 178 },
    { id: 'kids_shirt_graphic', name: 'Boys Graphic T-Shirt', description: 'Fun graphic tee', price: 2900, image: '👕', category: "Kids & Baby", rating: 4.5, reviews: 289 },
    { id: 'kids_jacket_denim', name: 'Kids Denim Jacket', description: 'Classic denim jacket', price: 4900, image: '🧥', category: "Kids & Baby", rating: 4.6, reviews: 234 },
    { id: 'kids_shoes_sneakers', name: 'Kids Sneakers', description: 'Comfortable athletic shoes', price: 5900, image: '👟', category: "Kids & Baby", rating: 4.7, reviews: 412 },
    { id: 'kids_toys_building', name: 'Building Block Set', description: 'Creative building toy set', price: 3900, image: '🧸', category: "Kids & Baby", rating: 4.9, reviews: 567 },
    { id: 'kids_backpack_school', name: 'School Backpack', description: 'Durable backpack for school', price: 4900, image: '🎒', category: "Kids & Baby", rating: 4.7, reviews: 345 }
  ]
}

// Category icons mapping
const CATEGORY_ICONS = {
  "Women's Clothing": Shirt,
  "Men's Clothing": Shirt,
  "Jewelry & Watches": Watch,
  "Beauty & Fragrance": Sparkles,
  "Home & Bedding": Home,
  "Shoes": ShoppingCart,
  "Handbags & Accessories": ShoppingBag,
  "Kids & Baby": Baby
}

function App() {
  const [step, setStep] = useState('shopping')
  const [cart, setCart] = useState([])
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [checkoutSession, setCheckoutSession] = useState(null)
  const [discountCode, setDiscountCode] = useState('')
  const [appliedDiscount, setAppliedDiscount] = useState(null)
  const [selectedAddress, setSelectedAddress] = useState(null)
  const [selectedShipping, setSelectedShipping] = useState(null)
  const [orderComplete, setOrderComplete] = useState(null)
  const [loading, setLoading] = useState(false)

  const formatPrice = (cents) => `$${(cents / 100).toFixed(2)}`

  // Get all products in a flat array
  const allProducts = Object.values(PRODUCTS).flat()

  // Filter products based on category and search
  const filteredProducts = allProducts.filter(product => {
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          product.description.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const addToCart = (product) => {
    const existing = cart.find(item => item.id === product.id)
    if (existing) {
      setCart(cart.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ))
    } else {
      setCart([...cart, { ...product, quantity: 1 }])
    }
  }

  const updateQuantity = (productId, delta) => {
    setCart(cart.map(item => {
      if (item.id === productId) {
        const newQuantity = item.quantity + delta
        return { ...item, quantity: Math.max(0, newQuantity) }
      }
      return item
    }).filter(item => item.quantity > 0))
  }

  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item.id !== productId))
  }

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)

  const createCheckoutSession = async () => {
    setLoading(true)
    try {
      const lineItems = cart.map(item => ({
        item: { id: item.id },
        quantity: item.quantity
      }))

      const response = await fetch(`${API_URL}/checkout-sessions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'UCP-Agent': 'profile="https://agent.example/profile"',
          'request-signature': 'test',
          'idempotency-key': crypto.randomUUID(),
          'request-id': crypto.randomUUID()
        },
        body: JSON.stringify({
          line_items: lineItems,
          currency: 'USD'
        })
      })

      const data = await response.json()
      setCheckoutSession(data)
      setStep('checkout')
    } catch (error) {
      console.error('Failed to create checkout session:', error)
      alert('Failed to start checkout. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const applyDiscount = async () => {
    if (!checkoutSession || !discountCode) return
    setLoading(true)
    try {
      const response = await fetch(`${API_URL}/checkout-sessions/${checkoutSession.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'UCP-Agent': 'profile="https://agent.example/profile"',
          'request-signature': 'test',
          'request-id': crypto.randomUUID()
        },
        body: JSON.stringify({
          discount_codes: [discountCode]
        })
      })

      const data = await response.json()
      setCheckoutSession(data)
      setAppliedDiscount(discountCode)
      setDiscountCode('')
    } catch (error) {
      console.error('Failed to apply discount:', error)
      alert('Invalid discount code')
    } finally {
      setLoading(false)
    }
  }

  const selectShipping = async () => {
    if (!checkoutSession) return
    setLoading(true)
    try {
      let response = await fetch(`${API_URL}/checkout-sessions/${checkoutSession.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'UCP-Agent': 'profile="https://agent.example/profile"',
          'request-signature': 'test',
          'request-id': crypto.randomUUID()
        },
        body: JSON.stringify({
          trigger_fulfillment_option_generation: true
        })
      })

      let data = await response.json()

      const address = data.buyer_identity?.addresses?.[0]
      if (address) {
        response = await fetch(`${API_URL}/checkout-sessions/${checkoutSession.id}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            'UCP-Agent': 'profile="https://agent.example/profile"',
            'request-signature': 'test',
            'request-id': crypto.randomUUID()
          },
          body: JSON.stringify({
            selected_shipping_destination: address.id
          })
        })

        data = await response.json()
        setSelectedAddress(address)
      }

      const shippingOption = data.fulfillment_options?.[0]
      if (shippingOption) {
        response = await fetch(`${API_URL}/checkout-sessions/${checkoutSession.id}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            'UCP-Agent': 'profile="https://agent.example/profile"',
            'request-signature': 'test',
            'request-id': crypto.randomUUID()
          },
          body: JSON.stringify({
            selected_fulfillment_option: shippingOption.id
          })
        })

        data = await response.json()
        setSelectedShipping(shippingOption)
      }

      setCheckoutSession(data)
      setStep('shipping')
    } catch (error) {
      console.error('Failed to select shipping:', error)
      alert('Failed to select shipping. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const completeCheckout = async () => {
    if (!checkoutSession) return
    setLoading(true)
    try {
      const response = await fetch(`${API_URL}/checkout-sessions/${checkoutSession.id}/complete`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'UCP-Agent': 'profile="https://agent.example/profile"',
          'request-signature': 'test',
          'request-id': crypto.randomUUID()
        },
        body: JSON.stringify({
          payment: {
            payment_handler: 'dev.ucp.mock_payment',
            payment_method_id: 'pm_mock'
          }
        })
      })

      const data = await response.json()
      setOrderComplete(data)
      setStep('confirmation')
      setCart([])
    } catch (error) {
      console.error('Failed to complete checkout:', error)
      alert('Payment failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <div className="logo" onClick={() => { setStep('shopping'); setSelectedCategory('All'); }}>
            <Star size={32} fill="#E31837" stroke="#E31837" />
            <span>Macy's</span>
          </div>
          <div className="search-bar">
            <Search size={20} />
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <nav className="nav">
            <button
              onClick={() => setStep('shopping')}
              className={step === 'shopping' ? 'active' : ''}
            >
              Shop
            </button>
            <button
              onClick={() => setStep('cart')}
              className={`cart-button ${step === 'cart' ? 'active' : ''}`}
            >
              <ShoppingBag size={20} />
              {cartCount > 0 && <span className="badge">{cartCount}</span>}
            </button>
          </nav>
        </div>
      </header>

      {step !== 'shopping' && (
        <div className="progress-bar">
          <div className={`progress-step ${['cart', 'checkout', 'shipping', 'payment', 'confirmation'].includes(step) ? 'active' : ''}`}>
            <ShoppingBag size={20} />
            <span>Cart</span>
          </div>
          <div className={`progress-step ${['checkout', 'shipping', 'payment', 'confirmation'].includes(step) ? 'active' : ''}`}>
            <Tag size={20} />
            <span>Checkout</span>
          </div>
          <div className={`progress-step ${['shipping', 'payment', 'confirmation'].includes(step) ? 'active' : ''}`}>
            <Truck size={20} />
            <span>Shipping</span>
          </div>
          <div className={`progress-step ${['payment', 'confirmation'].includes(step) ? 'active' : ''}`}>
            <CreditCard size={20} />
            <span>Payment</span>
          </div>
          <div className={`progress-step ${step === 'confirmation' ? 'active' : ''}`}>
            <CheckCircle size={20} />
            <span>Complete</span>
          </div>
        </div>
      )}

      <main className="main">
        {step === 'shopping' && (
          <div className="shopping-page">
            <div className="hero">
              <h1>Your Style, Your Story</h1>
              <p>Discover the latest trends in fashion, home, and beauty</p>
            </div>

            <div className="categories">
              <button
                className={`category-btn ${selectedCategory === 'All' ? 'active' : ''}`}
                onClick={() => setSelectedCategory('All')}
              >
                <Heart size={20} />
                <span>All</span>
              </button>
              {Object.keys(PRODUCTS).map(category => {
                const Icon = CATEGORY_ICONS[category]
                return (
                  <button
                    key={category}
                    className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
                    onClick={() => setSelectedCategory(category)}
                  >
                    <Icon size={20} />
                    <span>{category}</span>
                  </button>
                )
              })}
            </div>

            <div className="category-header">
              <h2>{selectedCategory === 'All' ? 'All Products' : selectedCategory}</h2>
              <span className="product-count">{filteredProducts.length} items</span>
            </div>

            <div className="products-grid">
              {filteredProducts.map(product => (
                <div key={product.id} className="product-card">
                  <div className="product-image">{product.image}</div>
                  <div className="product-info">
                    <h3>{product.name}</h3>
                    <p>{product.description}</p>
                    <div className="rating">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={16} fill={i < Math.floor(product.rating) ? '#FFB800' : 'none'} stroke="#FFB800" />
                      ))}
                      <span>{product.rating} ({product.reviews})</span>
                    </div>
                    <div className="product-footer">
                      <span className="price">{formatPrice(product.price)}</span>
                      <button onClick={() => addToCart(product)} className="add-to-cart">
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {step === 'cart' && (
          <div className="cart-page">
            <h2>Shopping Cart ({cartCount} items)</h2>
            {cart.length === 0 ? (
              <div className="empty-cart">
                <ShoppingBag size={64} />
                <p>Your cart is empty</p>
                <button onClick={() => setStep('shopping')} className="btn-primary">
                  Start Shopping
                </button>
              </div>
            ) : (
              <div className="cart-content">
                <div className="cart-items">
                  {cart.map(item => (
                    <div key={item.id} className="cart-item">
                      <div className="item-image">{item.image}</div>
                      <div className="item-details">
                        <h3>{item.name}</h3>
                        <p>{item.description}</p>
                        <span className="item-price">{formatPrice(item.price)}</span>
                      </div>
                      <div className="item-quantity">
                        <button onClick={() => updateQuantity(item.id, -1)}>
                          <Minus size={16} />
                        </button>
                        <span>{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, 1)}>
                          <Plus size={16} />
                        </button>
                      </div>
                      <div className="item-total">
                        {formatPrice(item.price * item.quantity)}
                      </div>
                      <button onClick={() => removeFromCart(item.id)} className="item-remove">
                        <Trash2 size={20} />
                      </button>
                    </div>
                  ))}
                </div>
                <div className="cart-summary">
                  <h3>Order Summary</h3>
                  <div className="summary-row">
                    <span>Subtotal</span>
                    <span>{formatPrice(cartTotal)}</span>
                  </div>
                  <div className="summary-row">
                    <span>Shipping</span>
                    <span>Calculated at checkout</span>
                  </div>
                  <div className="summary-total">
                    <span>Total</span>
                    <span>{formatPrice(cartTotal)}</span>
                  </div>
                  <button
                    onClick={createCheckoutSession}
                    className="btn-primary btn-large"
                    disabled={loading}
                  >
                    {loading ? 'Processing...' : 'Proceed to Checkout'}
                  </button>
                  <button onClick={() => setStep('shopping')} className="btn-secondary">
                    Continue Shopping
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {step === 'checkout' && checkoutSession && (
          <div className="checkout-page">
            <h2>Checkout</h2>
            <div className="checkout-content">
              <div className="checkout-main">
                <div className="checkout-section">
                  <h3><Gift size={24} /> Apply Discount Code</h3>
                  <div className="discount-form">
                    <input
                      type="text"
                      value={discountCode}
                      onChange={(e) => setDiscountCode(e.target.value)}
                      placeholder="Enter discount code (try: 10OFF)"
                      disabled={loading}
                    />
                    <button onClick={applyDiscount} disabled={loading || !discountCode}>
                      Apply
                    </button>
                  </div>
                  {appliedDiscount && (
                    <div className="discount-applied">
                      <CheckCircle size={20} />
                      <span>Discount code "{appliedDiscount}" applied!</span>
                    </div>
                  )}
                </div>

                <div className="checkout-section">
                  <h3>Order Items</h3>
                  {checkoutSession.line_items?.map((item, idx) => (
                    <div key={idx} className="checkout-item">
                      <span>{item.quantity}x {allProducts.find(p => p.id === item.item.id)?.name}</span>
                      <span>{formatPrice(item.price * item.quantity)}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="checkout-sidebar">
                <h3>Order Summary</h3>
                <div className="summary-row">
                  <span>Subtotal</span>
                  <span>{formatPrice(checkoutSession.order_total?.subtotal || 0)}</span>
                </div>
                {checkoutSession.order_total?.discount_total > 0 && (
                  <div className="summary-row discount">
                    <span>Discount</span>
                    <span>-{formatPrice(checkoutSession.order_total.discount_total)}</span>
                  </div>
                )}
                <div className="summary-total">
                  <span>Total</span>
                  <span>{formatPrice(checkoutSession.order_total?.total || 0)}</span>
                </div>
                <button
                  onClick={selectShipping}
                  className="btn-primary btn-large"
                  disabled={loading}
                >
                  {loading ? 'Processing...' : 'Continue to Shipping'}
                </button>
              </div>
            </div>
          </div>
        )}

        {step === 'shipping' && checkoutSession && (
          <div className="shipping-page">
            <h2>Shipping Details</h2>
            <div className="checkout-content">
              <div className="checkout-main">
                {selectedAddress && (
                  <div className="checkout-section">
                    <h3><Truck size={24} /> Delivery Address</h3>
                    <div className="address-card selected">
                      <CheckCircle size={20} />
                      <div>
                        <p><strong>{selectedAddress.name}</strong></p>
                        <p>{selectedAddress.street_address}</p>
                        <p>{selectedAddress.locality}, {selectedAddress.region} {selectedAddress.postal_code}</p>
                      </div>
                    </div>
                  </div>
                )}

                {selectedShipping && (
                  <div className="checkout-section">
                    <h3>Shipping Method</h3>
                    <div className="shipping-option selected">
                      <CheckCircle size={20} />
                      <div>
                        <p><strong>{selectedShipping.title}</strong></p>
                        <p>{selectedShipping.description}</p>
                      </div>
                      <span className="shipping-price">
                        {formatPrice(selectedShipping.cost)}
                      </span>
                    </div>
                  </div>
                )}
              </div>

              <div className="checkout-sidebar">
                <h3>Order Summary</h3>
                <div className="summary-row">
                  <span>Subtotal</span>
                  <span>{formatPrice(checkoutSession.order_total?.subtotal || 0)}</span>
                </div>
                {checkoutSession.order_total?.discount_total > 0 && (
                  <div className="summary-row discount">
                    <span>Discount</span>
                    <span>-{formatPrice(checkoutSession.order_total.discount_total)}</span>
                  </div>
                )}
                <div className="summary-row">
                  <span>Shipping</span>
                  <span>{formatPrice(selectedShipping?.cost || 0)}</span>
                </div>
                <div className="summary-total">
                  <span>Total</span>
                  <span>{formatPrice(checkoutSession.order_total?.total || 0)}</span>
                </div>
                <button
                  onClick={() => setStep('payment')}
                  className="btn-primary btn-large"
                >
                  Continue to Payment
                </button>
              </div>
            </div>
          </div>
        )}

        {step === 'payment' && checkoutSession && (
          <div className="payment-page">
            <h2>Payment</h2>
            <div className="checkout-content">
              <div className="checkout-main">
                <div className="checkout-section">
                  <h3><CreditCard size={24} /> Payment Method</h3>
                  <div className="payment-method">
                    <div className="mock-payment">
                      <div className="payment-icon">💳</div>
                      <p><strong>Test Payment</strong></p>
                      <p className="text-muted">Using mock payment handler for demo</p>
                    </div>
                  </div>
                </div>

                <div className="checkout-section">
                  <h3>Review Order</h3>
                  {checkoutSession.line_items?.map((item, idx) => (
                    <div key={idx} className="checkout-item">
                      <span>{item.quantity}x {allProducts.find(p => p.id === item.item.id)?.name}</span>
                      <span>{formatPrice(item.price * item.quantity)}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="checkout-sidebar">
                <h3>Order Summary</h3>
                <div className="summary-row">
                  <span>Subtotal</span>
                  <span>{formatPrice(checkoutSession.order_total?.subtotal || 0)}</span>
                </div>
                {checkoutSession.order_total?.discount_total > 0 && (
                  <div className="summary-row discount">
                    <span>Discount</span>
                    <span>-{formatPrice(checkoutSession.order_total.discount_total)}</span>
                  </div>
                )}
                <div className="summary-row">
                  <span>Shipping</span>
                  <span>{formatPrice(selectedShipping?.cost || 0)}</span>
                </div>
                <div className="summary-total">
                  <span>Total</span>
                  <span>{formatPrice(checkoutSession.order_total?.total || 0)}</span>
                </div>
                <button
                  onClick={completeCheckout}
                  className="btn-primary btn-large"
                  disabled={loading}
                >
                  {loading ? 'Processing...' : 'Place Order'}
                </button>
              </div>
            </div>
          </div>
        )}

        {step === 'confirmation' && orderComplete && (
          <div className="confirmation-page">
            <div className="confirmation-content">
              <div className="success-icon">
                <CheckCircle size={80} />
              </div>
              <h2>Order Confirmed!</h2>
              <p className="confirmation-subtitle">Thank you for shopping at Macy's</p>

              <div className="order-details">
                <div className="detail-row">
                  <span>Order ID:</span>
                  <span className="order-id">{orderComplete.order_id}</span>
                </div>
                <div className="detail-row">
                  <span>Status:</span>
                  <span className="status-badge">{orderComplete.checkout_status}</span>
                </div>
                <div className="detail-row">
                  <span>Total:</span>
                  <span className="total-amount">{formatPrice(orderComplete.order_total?.total || 0)}</span>
                </div>
              </div>

              <div className="confirmation-actions">
                <button onClick={() => {
                  setStep('shopping')
                  setSelectedCategory('All')
                  setSearchQuery('')
                  setCheckoutSession(null)
                  setAppliedDiscount(null)
                  setSelectedAddress(null)
                  setSelectedShipping(null)
                  setOrderComplete(null)
                }} className="btn-primary btn-large">
                  Continue Shopping
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      <footer className="footer">
        <p>Powered by Universal Commerce Protocol (UCP)</p>
        <p className="footer-subtitle">Complete Macy's-style shopping experience with 54 products across 8 categories</p>
      </footer>
    </div>
  )
}

export default App
