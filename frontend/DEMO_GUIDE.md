# Bloom & Co. - UCP E-Commerce Demo

A visually stunning Macy's-inspired UI demonstrating the Universal Commerce Protocol (UCP) checkout flow.

## 🚀 Quick Start

The application is now running at: **http://localhost:5173**

Backend API is running at: **http://localhost:8182**

## 🎨 Features

### Modern, Elegant Design
- **Macy's-inspired color scheme**: Deep red (#E31837) primary color with sophisticated gradients
- **Professional typography**: Clean, readable fonts with proper hierarchy
- **Smooth animations**: Hover effects, transitions, and micro-interactions
- **Responsive layout**: Works beautifully on desktop, tablet, and mobile

### Complete UCP Checkout Flow

## 📋 Step-by-Step Demo

### Step 1: Shopping Page
**What you'll see:**
- Elegant hero banner with gradient background
- Product grid with 4 flower/plant products
- Each product card shows:
  - Product emoji image
  - Name and description
  - Star ratings and review counts
  - Price in large, bold red text
  - "Add to Cart" button with hover animation

**Try this:**
1. Browse the products (Red Rose Bouquet, Ceramic Pot, White Orchid, Succulent Set)
2. Click "Add to Cart" on any product
3. Notice the cart badge appears in the header showing item count

**UCP Action:** Frontend builds local cart state

---

### Step 2: Shopping Cart
**What you'll see:**
- List of cart items with:
  - Product image, name, description
  - Quantity controls (+/- buttons)
  - Individual item price and total
  - Remove item button
- Sticky sidebar with order summary
- Subtotal and estimated shipping
- "Proceed to Checkout" button

**Try this:**
1. Add multiple items to cart
2. Adjust quantities using +/- buttons
3. Remove items with the trash icon
4. Click "Proceed to Checkout"

**UCP Action:** Creates checkout session via `POST /checkout-sessions`
```
API Call: POST http://localhost:8182/checkout-sessions
Payload: {
  "line_items": [{"item": {"id": "bouquet_roses"}, "quantity": 1}],
  "currency": "USD"
}
```

---

### Step 3: Checkout - Discount Codes
**What you'll see:**
- Progress bar at top showing current step (Cart → Checkout → Shipping → Payment → Complete)
- Discount code input field
- List of items in your order
- Updated order summary sidebar

**Try this:**
1. Enter discount code: **10OFF**
2. Click "Apply"
3. Watch the discount appear in green
4. See the total update in real-time

**UCP Action:** Updates checkout session via `PUT /checkout-sessions/{id}`
```
API Call: PUT http://localhost:8182/checkout-sessions/{session_id}
Payload: {
  "discount_codes": ["10OFF"]
}
```

---

### Step 4: Shipping Details
**What you'll see:**
- Selected delivery address in a styled card with checkmark
- Selected shipping method with cost
- Updated order summary including shipping fee

**Try this:**
1. Review the auto-selected address
2. Review the shipping option (Standard Shipping)
3. See how the total includes shipping costs
4. Click "Continue to Payment"

**UCP Actions:** Multiple API calls
```
1. Trigger fulfillment generation
   PUT /checkout-sessions/{id}
   Payload: {"trigger_fulfillment_option_generation": true}

2. Select shipping destination
   PUT /checkout-sessions/{id}
   Payload: {"selected_shipping_destination": "addr_1"}

3. Select shipping method
   PUT /checkout-sessions/{id}
   Payload: {"selected_fulfillment_option": "std-ship"}
```

---

### Step 5: Payment
**What you'll see:**
- Payment method section (shows mock payment for demo)
- Final order review with all items
- Complete order summary with all charges
- "Place Order" button

**Try this:**
1. Review your complete order
2. Verify all amounts (subtotal, discount, shipping)
3. Click "Place Order"

**UCP Action:** Complete checkout via `POST /checkout-sessions/{id}/complete`
```
API Call: POST http://localhost:8182/checkout-sessions/{id}/complete
Payload: {
  "payment": {
    "payment_handler": "dev.ucp.mock_payment",
    "payment_method_id": "pm_mock"
  }
}
```

---

### Step 6: Order Confirmation
**What you'll see:**
- Large animated green checkmark
- "Order Confirmed!" headline
- Order details card showing:
  - Order ID (UUID)
  - Status badge (completed)
  - Total amount
- "Continue Shopping" button

**Try this:**
1. Note your order ID
2. Celebrate your successful purchase!
3. Click "Continue Shopping" to start over

**UCP Result:** Order created and stored in transactions database

---

## 🎯 Key UCP Features Demonstrated

### 1. Discovery
The backend exposes UCP capabilities at `/.well-known/ucp`

### 2. Checkout Session Management
- Create session
- Update session (add discounts, select options)
- Complete session

### 3. Fulfillment Options
- Dynamic shipping rate calculation
- Address validation
- Multiple shipping methods

### 4. Payment Processing
- Mock payment handler integration
- Secure payment flow

### 5. Order Management
- Order creation
- Order tracking
- Order history

## 🛠 Technical Implementation

### Frontend Stack
- **React 18** with Hooks
- **Vite** for fast development
- **Lucide React** for beautiful icons
- **Modern CSS** with custom properties (CSS variables)
- **Fetch API** for REST calls

### Backend Stack
- **Python FastAPI** server
- **SQLite** databases (products & transactions)
- **UCP SDK** for protocol compliance
- **CORS enabled** for local development

### Design Principles
- **Mobile-first responsive design**
- **Accessibility considerations**
- **Performance optimizations**
- **User feedback at every step**
- **Error handling with friendly messages**

## 🎨 Color Palette

```css
Primary Red:    #E31837  (Macy's-inspired)
Primary Dark:   #C41230  (Hover states)
Secondary:      #1A1A1A  (Text & footer)
Success Green:  #22C55E  (Confirmations)
Background:     #F8F8F8  (Page background)
White:          #FFFFFF  (Cards)
```

## 📱 Responsive Breakpoints

- **Desktop**: 1400px max-width
- **Tablet**: < 1024px (stacked layout)
- **Mobile**: < 768px (compact cards)

## 🔧 Testing the API Directly

You can test the backend API using curl:

```bash
# Discovery
curl http://localhost:8182/.well-known/ucp | jq

# Create checkout session
curl -X POST http://localhost:8182/checkout-sessions \
  -H "Content-Type: application/json" \
  -H "UCP-Agent: profile=\"https://agent.example/profile\"" \
  -H "request-signature: test" \
  -H "idempotency-key: $(uuidgen)" \
  -H "request-id: $(uuidgen)" \
  -d '{
    "line_items": [{"item": {"id": "bouquet_roses"}, "quantity": 1}],
    "currency": "USD"
  }' | jq
```

## 🎉 What Makes This Special

1. **Visual Polish**: Every detail is crafted for a premium shopping experience
2. **Real UCP Integration**: Not a mock - actual UCP protocol implementation
3. **Complete Flow**: From browsing to confirmation, every step is implemented
4. **Educational**: Progress bar and clear steps help understand UCP flow
5. **Production-Ready Design**: Macy's-level visual quality and UX patterns

## 📸 Screenshots

Open http://localhost:5173 in your browser to see:
- Beautiful product cards with hover effects
- Smooth cart animations
- Professional checkout flow
- Delightful confirmation screen

Enjoy exploring the future of e-commerce with Universal Commerce Protocol! 🚀
