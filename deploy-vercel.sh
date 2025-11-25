#!/bin/bash

# Vantage App - Vercel Deployment Script
# Easiest deployment option!

echo "🚀 Deploying Vantage App to Vercel..."
echo ""

# Check if Vercel CLI is installed
if ! command -v vercel &> /dev/null; then
    echo "📦 Installing Vercel CLI..."
    npm install -g vercel
    echo ""
fi

echo "✨ Starting deployment..."
echo ""
echo "You'll be asked a few questions:"
echo "- Set up and deploy? → YES (Y)"
echo "- Link to existing project? → NO (N)"
echo "- Project name? → vantage-sports (or your choice)"
echo "- Directory? → ./ (just press Enter)"
echo "- Override settings? → NO (N)"
echo ""
echo "Press Enter to continue..."
read

# Deploy to Vercel
vercel --prod

echo ""
echo "✅ Deployment complete!"
echo ""
echo "Your app is now live! Check the URL above."
echo ""
echo "To update later, just run:"
echo "  ./deploy-vercel.sh"
echo ""
echo "Or simply:"
echo "  vercel --prod"


