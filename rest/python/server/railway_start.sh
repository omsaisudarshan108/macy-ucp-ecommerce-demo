#!/bin/bash

# Railway startup script for UCP Backend

set -e

echo "🚀 Starting UCP Backend on Railway..."

# Create data directory
mkdir -p /app/data

# Check if database already exists
if [ ! -f "/app/data/products.db" ]; then
    echo "📦 Initializing database for the first time..."
    python import_csv.py \
        --products_db_path=/app/data/products.db \
        --transactions_db_path=/app/data/transactions.db \
        --data_dir=../test_data/macys_store
    echo "✅ Database initialized successfully!"
else
    echo "✅ Database already exists, skipping initialization"
fi

# Start the server
echo "🌐 Starting FastAPI server on port $PORT..."
python server.py \
    --products_db_path=/app/data/products.db \
    --transactions_db_path=/app/data/transactions.db \
    --port=$PORT
