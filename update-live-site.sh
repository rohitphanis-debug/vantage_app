#!/bin/bash

# Quick Update Script for Live Vantage App
# Use this whenever you make changes to your app

echo "🔄 Updating your live Vantage app..."
echo ""

# Step 1: Build
echo "📦 Building production app..."
npm run build

if [ $? -ne 0 ]; then
    echo "❌ Build failed! Check errors above."
    exit 1
fi

echo "✅ Build successful!"
echo ""

# Step 2: Prepare for Vercel
echo "📁 Preparing deployment files..."
mkdir -p .vercel/output
rm -rf .vercel/output/static
cp -r dist .vercel/output/static

if [ ! -f .vercel/output/config.json ]; then
    echo '{"version":3}' > .vercel/output/config.json
fi

echo "✅ Files ready!"
echo ""

# Step 3: Deploy
echo "🚀 Deploying to Vercel..."
vercel --prod --prebuilt

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ ✅ ✅ DEPLOYMENT SUCCESSFUL! ✅ ✅ ✅"
    echo ""
    echo "Your live site: https://vantage-2l657o782-rohitp-tripmoneycos-projects.vercel.app"
    echo ""
    echo "Opening in browser..."
    sleep 2
    open "https://vantage-2l657o782-rohitp-tripmoneycos-projects.vercel.app"
else
    echo "❌ Deployment failed. Check errors above."
    exit 1
fi


