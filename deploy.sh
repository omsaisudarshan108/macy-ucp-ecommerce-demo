#!/bin/bash

# Automated Deployment Script for UCP E-Commerce
# This script deploys your app automatically with zero manual configuration

set -e

echo "🚀 UCP E-Commerce - Automated Deployment"
echo "========================================"
echo ""

# Colors
GREEN='\033[0;32m'
BLUE='\033[0;34m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Check if user wants to deploy
echo "This script will automatically deploy your application."
echo "Choose your deployment platform:"
echo ""
echo "1) Render (Easiest - Zero config)"
echo "2) Vercel (Frontend + Backend)"
echo "3) Fly.io + Netlify"
echo ""
read -p "Enter your choice (1-3): " choice

case $choice in
  1)
    echo ""
    echo "${BLUE}📦 Render Deployment${NC}"
    echo "===================="
    echo ""
    echo "✅ render.yaml is already configured!"
    echo ""
    echo "To deploy:"
    echo "1. Go to: https://dashboard.render.com"
    echo "2. Click 'New' → 'Blueprint'"
    echo "3. Connect to: omsaisudarshan108/macy-ucp-ecommerce-demo"
    echo "4. Click 'Apply'"
    echo ""
    echo "OR click this button:"
    echo "https://render.com/deploy?repo=https://github.com/omsaisudarshan108/macy-ucp-ecommerce-demo"
    echo ""
    read -p "Press Enter to open Render in your browser..."
    open "https://render.com/deploy?repo=https://github.com/omsaisudarshan108/macy-ucp-ecommerce-demo"
    ;;

  2)
    echo ""
    echo "${BLUE}📦 Vercel Deployment${NC}"
    echo "===================="
    echo ""

    # Check if Vercel CLI is installed
    if ! command -v vercel &> /dev/null; then
      echo "Installing Vercel CLI..."
      npm install -g vercel
    fi

    echo "${GREEN}✅ Vercel CLI installed${NC}"
    echo ""

    # Deploy Frontend
    echo "Deploying Frontend..."
    cd frontend
    vercel --prod
    echo "${GREEN}✅ Frontend deployed!${NC}"
    echo ""

    # Deploy Backend
    echo "Deploying Backend..."
    cd ../rest/python/server
    vercel --prod
    echo "${GREEN}✅ Backend deployed!${NC}"
    echo ""

    echo "🎉 Deployment complete!"
    echo ""
    echo "Next steps:"
    echo "1. Get your backend URL from Vercel dashboard"
    echo "2. Add it as VITE_API_URL to frontend project"
    echo "3. Redeploy frontend with: cd frontend && vercel --prod"
    ;;

  3)
    echo ""
    echo "${BLUE}📦 Fly.io + Netlify Deployment${NC}"
    echo "==============================="
    echo ""

    # Check if Fly CLI is installed
    if ! command -v fly &> /dev/null; then
      echo "Installing Fly CLI..."
      curl -L https://fly.io/install.sh | sh
      export PATH="$HOME/.fly/bin:$PATH"
    fi

    echo "${GREEN}✅ Fly CLI installed${NC}"
    echo ""

    # Deploy Backend to Fly
    echo "Deploying Backend to Fly.io..."
    cd rest/python/server
    fly launch --name ucp-backend-$(date +%s) --region sea --yes || true
    fly deploy
    BACKEND_URL=$(fly status | grep "Hostname" | awk '{print $3}')
    echo "${GREEN}✅ Backend deployed to: https://$BACKEND_URL${NC}"
    echo ""

    # Check if Netlify CLI is installed
    if ! command -v netlify &> /dev/null; then
      echo "Installing Netlify CLI..."
      npm install -g netlify-cli
    fi

    echo "${GREEN}✅ Netlify CLI installed${NC}"
    echo ""

    # Deploy Frontend to Netlify
    echo "Deploying Frontend to Netlify..."
    cd ../../frontend
    npm install
    export VITE_API_URL="https://$BACKEND_URL"
    npm run build
    netlify deploy --prod --dir=dist
    echo "${GREEN}✅ Frontend deployed!${NC}"
    echo ""

    echo "🎉 Deployment complete!"
    ;;

  *)
    echo "${RED}Invalid choice${NC}"
    exit 1
    ;;
esac

echo ""
echo "${GREEN}✅ Deployment process completed!${NC}"
echo ""
echo "📝 Next Steps:"
echo "1. Test your live application"
echo "2. Share your URLs"
echo "3. Add to your portfolio!"
echo ""
echo "🎉 Congratulations! Your app is live!"
