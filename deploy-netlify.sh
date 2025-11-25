#!/bin/bash

# Vantage App - Netlify Deployment Script

echo "🚀 Deploying Vantage App to Netlify..."
echo ""

# Check if Netlify CLI is installed
if ! command -v netlify &> /dev/null; then
    echo "📦 Installing Netlify CLI..."
    npm install -g netlify-cli
    echo ""
fi

# Build the app
echo "🔨 Building production app..."
npm run build

if [ $? -ne 0 ]; then
    echo "❌ Build failed! Check the errors above."
    exit 1
fi

echo "✅ Build successful!"
echo ""

# Check if already logged in
echo "🔐 Checking Netlify login..."
netlify status 2>/dev/null

if [ $? -ne 0 ]; then
    echo "Please login to Netlify (browser will open)..."
    netlify login
fi

echo ""
echo "📤 Deploying to Netlify..."
echo ""

# Deploy
netlify deploy --prod --dir=dist

echo ""
echo "✅ Deployment complete!"
echo ""
echo "Your app is now live! Check the URL above."
echo ""
echo "To update later, just run:"
echo "  ./deploy-netlify.sh"


