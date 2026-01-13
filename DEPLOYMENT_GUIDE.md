# Deployment Guide - UCP E-Commerce Demo

## 🚀 Deployment Overview

This application consists of two components that need to be deployed:

1. **React Frontend** (Vite + React) - Port 5173
2. **FastAPI Backend** (Python) - Port 8182

**Note**: Streamlit is not suitable for this application as it's designed for Python data apps, not React frontends.

---

## ✅ Recommended: Vercel + Railway (Free Tier)

This is the best option for this tech stack with generous free tiers.

### Frontend Deployment (Vercel)

#### Step 1: Prepare Frontend for Production

1. Update API URL for production in `frontend/src/App.jsx`:

```javascript
// Change this line:
const API_URL = 'http://localhost:8182'

// To (use your Railway backend URL):
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8182'
```

2. Create `frontend/.env.production`:

```bash
VITE_API_URL=https://your-backend-url.railway.app
```

3. Build the frontend:

```bash
cd frontend
npm install
npm run build
```

#### Step 2: Deploy to Vercel

**Option A: Using Vercel CLI**

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy from frontend directory
cd frontend
vercel --prod
```

**Option B: Using Vercel Dashboard**

1. Go to [vercel.com](https://vercel.com)
2. Connect your GitHub repository
3. Set root directory to `frontend`
4. Add environment variable: `VITE_API_URL` → Your Railway backend URL
5. Deploy!

---

### Backend Deployment (Railway)

#### Step 1: Prepare Backend

Create `rest/python/server/railway.json`:

```json
{
  "$schema": "https://railway.app/railway.schema.json",
  "build": {
    "builder": "NIXPACKS"
  },
  "deploy": {
    "startCommand": "python server.py --products_db_path=/app/products.db --transactions_db_path=/app/transactions.db --port=$PORT",
    "restartPolicyType": "ON_FAILURE"
  }
}
```

Create `rest/python/server/Procfile`:

```
web: cd rest/python/server && python server.py --products_db_path=/tmp/products.db --transactions_db_path=/tmp/transactions.db --port=$PORT
```

Create `rest/python/server/runtime.txt`:

```
python-3.12
```

#### Step 2: Deploy to Railway

1. Go to [railway.app](https://railway.app)
2. Create new project
3. Deploy from GitHub repository
4. Set root directory to `rest/python/server`
5. Add environment variables:
   - `PORT`: (Railway provides this automatically)
6. Railway will auto-detect Python and install dependencies
7. Note your Railway URL (e.g., `https://your-app.railway.app`)

#### Step 3: Initialize Database on Railway

You'll need to run the import script once:

```bash
# SSH into Railway container or use Railway CLI
railway run python import_csv.py \
  --products_db_path=/tmp/products.db \
  --transactions_db_path=/tmp/transactions.db \
  --data_dir=../test_data/macys_store
```

---

## Option 2: Netlify + Render

### Frontend (Netlify)

1. Build the frontend:
```bash
cd frontend
npm run build
```

2. Deploy to Netlify:
   - Drag and drop `frontend/dist` folder to [netlify.com/drop](https://app.netlify.com/drop)
   - Or connect GitHub repo with build settings:
     - Base directory: `frontend`
     - Build command: `npm run build`
     - Publish directory: `frontend/dist`

3. Add environment variable in Netlify:
   - `VITE_API_URL`: Your Render backend URL

### Backend (Render)

1. Create `render.yaml` in root:

```yaml
services:
  - type: web
    name: ucp-backend
    env: python
    buildCommand: cd rest/python/server && pip install -r requirements.txt
    startCommand: cd rest/python/server && python server.py --products_db_path=/tmp/products.db --transactions_db_path=/tmp/transactions.db --port=$PORT
    envVars:
      - key: PYTHON_VERSION
        value: 3.12
```

2. Deploy to [render.com](https://render.com)

---

## Option 3: Docker Deployment

### Create Dockerfile for Backend

`rest/python/server/Dockerfile`:

```dockerfile
FROM python:3.12-slim

WORKDIR /app

# Install uv
RUN pip install uv

# Copy backend code
COPY rest/python/server /app
COPY rest/python/test_data /app/test_data

# Install dependencies
RUN uv pip install --system -r /app/requirements.txt

# Initialize database
RUN python import_csv.py \
    --products_db_path=/app/products.db \
    --transactions_db_path=/app/transactions.db \
    --data_dir=/app/test_data/macys_store

# Expose port
EXPOSE 8182

# Run server
CMD ["python", "server.py", \
     "--products_db_path=/app/products.db", \
     "--transactions_db_path=/app/transactions.db", \
     "--port=8182"]
```

### Create Dockerfile for Frontend

`frontend/Dockerfile`:

```dockerfile
FROM node:20-alpine as builder

WORKDIR /app

# Copy package files
COPY frontend/package*.json ./

# Install dependencies
RUN npm ci

# Copy source
COPY frontend/ ./

# Build
RUN npm run build

# Production image
FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
COPY frontend/nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

### Create docker-compose.yml

```yaml
version: '3.8'

services:
  backend:
    build:
      context: .
      dockerfile: rest/python/server/Dockerfile
    ports:
      - "8182:8182"
    environment:
      - PORT=8182
    volumes:
      - backend-data:/app

  frontend:
    build:
      context: .
      dockerfile: frontend/Dockerfile
    ports:
      - "80:80"
    environment:
      - VITE_API_URL=http://backend:8182
    depends_on:
      - backend

volumes:
  backend-data:
```

Deploy to:
- **AWS ECS/Fargate**
- **Google Cloud Run**
- **Azure Container Instances**
- **DigitalOcean App Platform**

---

## Option 4: Single Server Deployment (VPS)

If you have a VPS (DigitalOcean, Linode, AWS EC2, etc.):

### Setup Script

```bash
#!/bin/bash

# Update system
sudo apt update && sudo apt upgrade -y

# Install dependencies
sudo apt install -y python3.12 python3-pip nodejs npm nginx

# Install uv
pip install uv

# Clone repository
git clone https://github.com/YOUR_USERNAME/ucp-samples.git
cd ucp-samples

# Setup backend
cd rest/python/server
uv pip install -r requirements.txt
python import_csv.py \
  --products_db_path=/var/lib/ucp/products.db \
  --transactions_db_path=/var/lib/ucp/transactions.db \
  --data_dir=../test_data/macys_store

# Setup frontend
cd ../../../frontend
npm install
npm run build

# Configure nginx
sudo cp nginx.conf /etc/nginx/sites-available/ucp
sudo ln -s /etc/nginx/sites-available/ucp /etc/nginx/sites-enabled/
sudo systemctl restart nginx

# Setup systemd service for backend
sudo systemctl enable ucp-backend
sudo systemctl start ucp-backend
```

---

## 🔧 Configuration Files to Create

### 1. Frontend Environment Variables

Create `frontend/.env.production`:

```env
VITE_API_URL=https://your-backend-domain.com
```

### 2. Backend Requirements

Ensure `rest/python/server/requirements.txt` exists:

```txt
fastapi>=0.109.0
uvicorn[standard]>=0.38.0
pydantic>=2.12.0
absl-py>=2.3.1
sqlalchemy>=2.0.0
aiosqlite>=0.19.0
greenlet>=3.0.0
```

### 3. Nginx Configuration (for frontend)

`frontend/nginx.conf`:

```nginx
server {
    listen 80;
    server_name _;

    root /usr/share/nginx/html;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location /api {
        proxy_pass http://backend:8182;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

---

## 🎯 Quick Start: Vercel + Railway (Recommended)

### 1. Deploy Backend First (Railway)

```bash
# From project root
cd rest/python/server

# Railway will auto-detect and deploy
# Get your URL: https://your-app.railway.app
```

### 2. Update Frontend Configuration

```bash
# frontend/.env.production
VITE_API_URL=https://your-app.railway.app
```

### 3. Deploy Frontend (Vercel)

```bash
cd frontend
vercel --prod
```

### 4. Done! 🎉

Your app is now live:
- Frontend: `https://your-app.vercel.app`
- Backend: `https://your-app.railway.app`

---

## 📊 Cost Comparison

| Platform | Frontend | Backend | Total/Month | Free Tier |
|----------|----------|---------|-------------|-----------|
| **Vercel + Railway** | Free | $5-10 | $5-10 | ✅ Generous |
| **Netlify + Render** | Free | $7 | $7 | ✅ 750 hrs/mo |
| **AWS (ECS)** | $5 | $15 | $20 | ❌ Limited |
| **Heroku** | $7 | $7 | $14 | ❌ No free tier |
| **DigitalOcean** | $6 | $6 | $12 | ❌ No free tier |

---

## 🔍 Testing Deployment

After deployment, test your application:

```bash
# Test backend health
curl https://your-backend.railway.app/.well-known/ucp

# Test frontend
open https://your-frontend.vercel.app
```

---

## 🚨 Important Notes

1. **CORS Configuration**: Backend already has CORS enabled for development. For production, update allowed origins in `server.py`:

```python
app.add_middleware(
    CORSMiddleware,
    allow_origins=["https://your-frontend.vercel.app"],  # Specific domain
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

2. **Database Persistence**: For Railway/Render, consider using:
   - Railway Volumes
   - External database (PostgreSQL on Railway)
   - S3 for database backups

3. **Environment Variables**: Never commit sensitive data. Use platform environment variable managers.

4. **API URL**: Frontend needs to know backend URL. Use environment variables.

---

## 📞 Support

For deployment issues:
- **Vercel**: [vercel.com/docs](https://vercel.com/docs)
- **Railway**: [docs.railway.app](https://docs.railway.app)
- **Netlify**: [docs.netlify.com](https://docs.netlify.com)
- **Render**: [render.com/docs](https://render.com/docs)

---

## 🎉 Next Steps

1. Choose your deployment platform
2. Follow the relevant guide above
3. Test your deployed application
4. Share your live URL!

Good luck with your deployment! 🚀
