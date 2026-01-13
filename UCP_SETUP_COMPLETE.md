# Universal Commerce Protocol (UCP) - Setup Complete

## Status: Fully Operational

The UCP reference implementation has been successfully set up and tested.

---

## What is UCP?

The Universal Commerce Protocol (UCP) is a standardized API specification that enables AI agents to interact with e-commerce systems in a consistent way. It provides:

- **Standardized Discovery**: Businesses publish capabilities at `/.well-known/ucp`
- **Checkout Sessions**: Create and manage shopping carts
- **Payment Handling**: Support for multiple payment methods
- **Order Management**: Track orders, refunds, and returns
- **Extension System**: Discounts, fulfillment options, and custom features

---

## Server Details

### Running Server
- **URL**: http://localhost:8182
- **Status**: Running in background
- **API Documentation**: http://localhost:8182/docs
- **Discovery Endpoint**: http://localhost:8182/.well-known/ucp

### Sample Store
- **Type**: Flower Shop
- **Products Database**: `/tmp/ucp_test/products.db`
- **Transactions Database**: `/tmp/ucp_test/transactions.db`
- **Test Data**: Loaded from `../test_data/flower_shop`

---

## Project Structure

```
/Users/Shannanigans/
├── sdk/
│   └── python/                    # UCP Python SDK
│       ├── .venv/                 # Virtual environment
│       └── ucp_sdk/               # SDK source code
│
└── ucp-samples/
    ├── rest/
    │   ├── python/
    │   │   ├── server/            # FastAPI UCP server
    │   │   │   ├── server.py      # Main server application
    │   │   │   ├── import_csv.py  # Database initialization
    │   │   │   └── .venv/         # Server virtual environment
    │   │   │
    │   │   ├── client/            # Test clients
    │   │   │   └── flower_shop/
    │   │   │       ├── simple_happy_path_client.py
    │   │   │       └── .venv/     # Client virtual environment
    │   │   │
    │   │   └── test_data/         # Sample data
    │   │       └── flower_shop/
    │   │           ├── products.csv
    │   │           ├── promotions.csv
    │   │           ├── inventory.csv
    │   │           ├── customers.csv
    │   │           ├── customer_addresses.csv
    │   │           ├── payment_instruments.csv
    │   │           ├── discounts.csv
    │   │           └── shipping_rates.csv
    │   │
    │   └── nodejs/                # Node.js implementation
    │
    └── a2a/                       # Agent-to-Agent implementations
```

---

## Installation Summary

### 1. Installed uv Package Manager
```bash
curl -LsSf https://astral.sh/uv/install.sh | sh
# Installed to: /Users/Shannanigans/.local/bin
```

### 2. Cloned Repositories
```bash
# SDK
mkdir -p /Users/Shannanigans/sdk
git clone https://github.com/Universal-Commerce-Protocol/python-sdk.git sdk/python

# Samples (already cloned)
# Located at: /Users/Shannanigans/ucp-samples
```

### 3. Installed Dependencies
```bash
# SDK dependencies
cd /Users/Shannanigans/sdk/python
uv sync

# Server dependencies
cd /Users/Shannanigans/ucp-samples/rest/python/server
uv sync

# Client dependencies
cd /Users/Shannanigans/ucp-samples/rest/python/client/flower_shop
uv sync
```

### 4. Initialized Database
```bash
mkdir -p /tmp/ucp_test
cd /Users/Shannanigans/ucp-samples/rest/python/server
uv run import_csv.py \
    --products_db_path=/tmp/ucp_test/products.db \
    --transactions_db_path=/tmp/ucp_test/transactions.db \
    --data_dir=../test_data/flower_shop
```

**Database Contents:**
- Products from CSV
- Promotions
- Inventory levels
- Customer data and addresses
- Payment instruments
- Discount codes (e.g., "10OFF")
- Shipping rates

### 5. Started Server
```bash
cd /Users/Shannanigans/ucp-samples/rest/python/server
uv run server.py \
    --products_db_path=/tmp/ucp_test/products.db \
    --transactions_db_path=/tmp/ucp_test/transactions.db \
    --port=8182
```

---

## Testing Results

### Happy Path Test: SUCCESS ✓

Ran the simple happy path client which successfully completed:

1. **Discovery**: Retrieved merchant capabilities from `/.well-known/ucp`
   - Found 3 payment handlers: Shop Pay, Google Pay, Mock Payment Handler

2. **Create Checkout Session**: Created session `7220dc1b-c5c4-47a9-b9e5-8e3ddd54753c`
   - Initial total: $35.00

3. **Add Item**: Added Ceramic Pot
   - New total: $65.00
   - Item count: 2

4. **Apply Discount**: Used code "10OFF"
   - Discount applied: 10% off
   - New total: $58.50

5. **Select Fulfillment**: Chose standard shipping
   - Destination: addr_1
   - Option: std-ship

6. **Complete Payment**: Processed payment
   - Status: completed
   - Order ID: `3a4a2514-e297-4767-84e5-2fd02f652487`
   - Permalink: http://localhost:8182/orders/3a4a2514-e297-4767-84e5-2fd02f652487

---

## UCP Capabilities

The server exposes the following UCP capabilities:

### Core Shopping Service
- **Version**: 2026-01-11
- **Spec**: https://ucp.dev/specs/shopping
- **Endpoint**: http://localhost:8182/

### Capabilities
1. **Checkout** (`dev.ucp.shopping.checkout`)
   - Create and manage checkout sessions
   - Add/update items in cart
   - Apply discounts and promotions

2. **Order** (`dev.ucp.shopping.order`)
   - Retrieve order details
   - Track order status

3. **Refund** (`dev.ucp.shopping.refund`)
   - Process refunds
   - Extends order capability

4. **Return** (`dev.ucp.shopping.return`)
   - Handle product returns
   - Extends order capability

### Extensions
1. **Discount Extension** (`dev.ucp.shopping.checkout.extension.discount`)
   - Apply discount codes
   - Automatic promotions

2. **Fulfillment Extension** (`dev.ucp.shopping.checkout.extension.fulfillment`)
   - Generate shipping options
   - Calculate shipping costs
   - Select delivery address

### Payment Handlers
1. **Shop Pay** (`com.shopify.shop_pay`)
2. **Google Pay** (`google.pay`)
3. **Mock Payment Handler** (`dev.ucp.mock_payment`)

---

## API Endpoints

### Discovery
- `GET /.well-known/ucp` - Get merchant capabilities

### Checkout Sessions
- `POST /checkout-sessions` - Create new checkout session
- `GET /checkout-sessions/{id}` - Get checkout details
- `PUT /checkout-sessions/{id}` - Update checkout (add items, apply discounts, select fulfillment)
- `POST /checkout-sessions/{id}/complete` - Complete checkout and create order

### Orders
- `GET /orders/{id}` - Get order details
- `POST /orders/{id}/refund` - Request refund
- `POST /orders/{id}/return` - Request return

### Testing (Development Only)
- `POST /testing/simulate-shipping/{id}` - Simulate order shipped event
  - Requires `Simulation-Secret` header

---

## How to Use

### Start the Server
```bash
source $HOME/.local/bin/env
cd /Users/Shannanigans/ucp-samples/rest/python/server
uv run server.py \
    --products_db_path=/tmp/ucp_test/products.db \
    --transactions_db_path=/tmp/ucp_test/transactions.db \
    --port=8182
```

### Run Test Client
```bash
source $HOME/.local/bin/env
cd /Users/Shannanigans/ucp-samples/rest/python/client/flower_shop
uv run simple_happy_path_client.py --server_url=http://localhost:8182
```

### Test Discovery Endpoint
```bash
curl -X GET http://localhost:8182/.well-known/ucp | python3 -m json.tool
```

### View API Documentation
Open in browser: http://localhost:8182/docs

---

## Key Features Demonstrated

### 1. Service Discovery
Agents can automatically discover what a merchant supports without hard-coded integrations.

### 2. Checkout Session Management
- Create sessions with initial items
- Add/remove items dynamically
- Session state is maintained server-side

### 3. Extension System
- **Discounts**: Apply codes, automatic promotions
- **Fulfillment**: Calculate shipping, select delivery options

### 4. Payment Abstraction
Multiple payment methods supported through standardized handlers.

### 5. Order Lifecycle
- Checkout → Payment → Order confirmation
- Support for refunds and returns

---

## Database Schema

The SQLite databases contain:

### Products Database (`products.db`)
- **products**: Product catalog with SKUs, names, prices, descriptions
- **promotions**: Active promotional offers
- **inventory**: Stock levels per product
- **customers**: Customer profiles
- **customer_addresses**: Shipping/billing addresses
- **payment_instruments**: Saved payment methods
- **discounts**: Discount codes and rules
- **shipping_rates**: Shipping cost calculations

### Transactions Database (`transactions.db`)
- **checkout_sessions**: Active and completed checkouts
- **orders**: Completed orders
- **refunds**: Refund requests
- **returns**: Return requests
- **webhooks**: Event notifications

---

## Development Notes

### Dependencies Installed

**SDK (32 packages)**:
- pydantic 2.12.5
- httpx 0.28.1
- ruff, black, isort
- datamodel-code-generator

**Server (59 packages)**:
- fastapi 0.128.0
- uvicorn 0.40.0
- sqlalchemy 2.0.45
- aiosqlite 0.22.1
- typer 0.12.5
- pytest 9.0.2

**Client (16 packages)**:
- httpx 0.28.1
- pydantic 2.12.5
- ucp-sdk 0.1.0

### Environment
- **Python**: 3.12.11 (via miniforge3)
- **Package Manager**: uv (modern, fast Python package manager)
- **Virtual Environments**: Separate .venv for SDK, server, and client

---

## Next Steps

### Integration with Macy's Platform

The UCP server can be integrated with your Macy's Universal Commerce Platform:

1. **Update Macy's API**: Implement UCP endpoints alongside existing API
2. **Map Product Data**: Convert Macy's product catalog to UCP format
3. **Add Discovery Profile**: Expose `/.well-known/ucp` on Macy's platform
4. **Implement Extensions**: Add Macy's-specific discount and fulfillment logic
5. **Payment Integration**: Configure Macy's payment processors as UCP handlers

### Explore Other Implementations

The samples repository also includes:
- **Node.js/Hono**: `rest/nodejs/` - Alternative implementation
- **A2A (Agent-to-Agent)**: `a2a/` - Chat-based commerce interactions

### Build Custom Clients

Use the SDK to build AI agents that can:
- Search products across multiple merchants
- Compare prices and availability
- Complete purchases on behalf of users
- Track orders and handle returns

---

## Resources

- **UCP Specification**: https://ucp.dev/specs/shopping
- **Python SDK**: https://github.com/Universal-Commerce-Protocol/python-sdk
- **Samples Repository**: https://github.com/Universal-Commerce-Protocol/samples
- **API Documentation**: http://localhost:8182/docs
- **Discovery Profile**: http://localhost:8182/.well-known/ucp

---

## Summary

The Universal Commerce Protocol reference implementation is now fully operational on your local machine. The flower shop example demonstrates:

- Standardized e-commerce APIs
- Agent-friendly discovery mechanism
- Extensible architecture for custom features
- Support for modern payment methods
- Complete order lifecycle management

You can now explore the implementation, test different scenarios, and integrate UCP concepts into your Macy's Universal Commerce Platform.

---

**Setup Date**: January 12, 2026
**Server Status**: Running on http://localhost:8182
**Test Status**: All happy path tests passing ✓
