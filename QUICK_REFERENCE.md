# UCP Quick Reference Guide

## Server Commands

### Start Server
```bash
source $HOME/.local/bin/env
cd /Users/Shannanigans/ucp-samples/rest/python/server
uv run server.py \
    --products_db_path=/tmp/ucp_test/products.db \
    --transactions_db_path=/tmp/ucp_test/transactions.db \
    --port=8182
```

### Stop Server
```bash
# Find the process
ps aux | grep server.py

# Kill by PID
kill <PID>
```

### Reset Database
```bash
cd /Users/Shannanigans/ucp-samples/rest/python/server
uv run import_csv.py \
    --products_db_path=/tmp/ucp_test/products.db \
    --transactions_db_path=/tmp/ucp_test/transactions.db \
    --data_dir=../test_data/flower_shop
```

---

## Testing Commands

### Run Happy Path Client
```bash
source $HOME/.local/bin/env
cd /Users/Shannanigans/ucp-samples/rest/python/client/flower_shop
uv run simple_happy_path_client.py --server_url=http://localhost:8182
```

### Test Discovery
```bash
curl -X GET http://localhost:8182/.well-known/ucp | python3 -m json.tool
```

### View API Docs
Open browser: http://localhost:8182/docs

---

## Key URLs

| Resource | URL |
|----------|-----|
| Server | http://localhost:8182 |
| API Docs | http://localhost:8182/docs |
| OpenAPI Schema | http://localhost:8182/openapi.json |
| Discovery Profile | http://localhost:8182/.well-known/ucp |

---

## Project Locations

| Component | Path |
|-----------|------|
| UCP Samples | `/Users/Shannanigans/ucp-samples` |
| Python SDK | `/Users/Shannanigans/sdk/python` |
| Server Code | `/Users/Shannanigans/ucp-samples/rest/python/server` |
| Client Code | `/Users/Shannanigans/ucp-samples/rest/python/client/flower_shop` |
| Test Data | `/Users/Shannanigans/ucp-samples/rest/python/test_data/flower_shop` |
| Products DB | `/tmp/ucp_test/products.db` |
| Transactions DB | `/tmp/ucp_test/transactions.db` |

---

## Example API Calls

### Create Checkout Session
```bash
curl -X POST http://localhost:8182/checkout-sessions \
  -H "Content-Type: application/json" \
  -H "ucp-agent: test-agent" \
  -H "request-signature: test-signature" \
  -H "request-id: $(uuidgen)" \
  -H "idempotency-key: $(uuidgen)" \
  -d '{
    "items": [{
      "product_id": "rose-bouquet",
      "quantity": 1
    }]
  }'
```

### Get Discovery Profile
```bash
curl -X GET http://localhost:8182/.well-known/ucp
```

---

## Common Tasks

### View Server Logs
If running in background, check the output file or restart in foreground.

### Inspect Database
```bash
sqlite3 /tmp/ucp_test/products.db

# List tables
.tables

# View products
SELECT * FROM products;

# Exit
.quit
```

### Update Test Data
1. Edit CSV files in `../test_data/flower_shop/`
2. Re-run `import_csv.py` to reload database
3. Restart server

---

## Troubleshooting

### Port Already in Use
```bash
# Find process using port 8182
lsof -i :8182

# Kill the process
kill -9 <PID>
```

### Database Locked
```bash
# Stop server first
# Then delete and recreate databases
rm -f /tmp/ucp_test/*.db
uv run import_csv.py --products_db_path=/tmp/ucp_test/products.db ...
```

### Module Not Found
```bash
# Make sure uv environment is sourced
source $HOME/.local/bin/env

# Reinstall dependencies
cd /Users/Shannanigans/ucp-samples/rest/python/server
uv sync
```

---

## UCP Capabilities Summary

### Services
- `dev.ucp.shopping` - Core shopping service

### Capabilities
- `dev.ucp.shopping.checkout` - Checkout management
- `dev.ucp.shopping.order` - Order tracking
- `dev.ucp.shopping.refund` - Refund processing
- `dev.ucp.shopping.return` - Return handling

### Extensions
- `dev.ucp.shopping.checkout.extension.discount` - Discount codes
- `dev.ucp.shopping.checkout.extension.fulfillment` - Shipping options

### Payment Handlers
- `com.shopify.shop_pay` - Shop Pay
- `google.pay` - Google Pay
- `dev.ucp.mock_payment` - Mock handler for testing

---

## Quick Test Workflow

1. **Start Server**
   ```bash
   cd /Users/Shannanigans/ucp-samples/rest/python/server
   source $HOME/.local/bin/env
   uv run server.py --products_db_path=/tmp/ucp_test/products.db --transactions_db_path=/tmp/ucp_test/transactions.db --port=8182
   ```

2. **Verify Discovery**
   ```bash
   curl http://localhost:8182/.well-known/ucp
   ```

3. **Run Test Client**
   ```bash
   cd /Users/Shannanigans/ucp-samples/rest/python/client/flower_shop
   uv run simple_happy_path_client.py --server_url=http://localhost:8182
   ```

4. **View API Docs**
   - Open http://localhost:8182/docs in browser

---

## Useful Python SDK Commands

### From Python REPL
```python
from ucp_sdk import UCPClient

# Create client
client = UCPClient(base_url="http://localhost:8182")

# Get discovery profile
profile = client.discover()
print(profile)
```

---

## Data Files

The flower shop test data includes:

- `products.csv` - Product catalog (roses, tulips, pots, etc.)
- `promotions.csv` - Active promotions
- `inventory.csv` - Stock levels
- `customers.csv` - Test customer accounts
- `customer_addresses.csv` - Shipping addresses
- `payment_instruments.csv` - Saved payment methods
- `discounts.csv` - Discount codes (e.g., "10OFF")
- `shipping_rates.csv` - Shipping cost rules

---

## Status Check

### Is Server Running?
```bash
curl -s http://localhost:8182/.well-known/ucp > /dev/null && echo "Server is running" || echo "Server is down"
```

### Check Database
```bash
ls -lh /tmp/ucp_test/
```

### View Recent Logs
If running in background, check the output file location.

---

**Last Updated**: January 12, 2026
