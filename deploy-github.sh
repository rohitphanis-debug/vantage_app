#!/bin/bash

# Vantage App - GitHub Pages Deployment Script

echo "🚀 Deploying Vantage App to GitHub Pages..."
echo ""

# Check if git is initialized
if [ ! -d .git ]; then
    echo "📦 Initializing git repository..."
    git init
    git branch -M main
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

# Update vite config for GitHub Pages
echo "⚙️  Configuring for GitHub Pages..."

# Navigate to dist
cd dist

# Initialize git in dist
git init
git branch -M gh-pages
git add -A
git commit -m "Deploy to GitHub Pages"

echo ""
echo "📤 Ready to push to GitHub!"
echo ""
echo "Next steps:"
echo "1. Create a new repository on GitHub: https://github.com/new"
echo "2. Name it: vantage-app"
echo "3. Run these commands (replace YOUR_USERNAME):"
echo ""
echo "   cd dist"
echo "   git remote add origin https://github.com/YOUR_USERNAME/vantage-app.git"
echo "   git push -u origin gh-pages --force"
echo ""
echo "4. Go to repository Settings > Pages"
echo "5. Select branch: gh-pages"
echo "6. Click Save"
echo ""
echo "Your site will be live at: https://YOUR_USERNAME.github.io/vantage-app"


