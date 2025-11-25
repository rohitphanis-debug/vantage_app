#!/bin/bash

# Vantage App - Android Build Script
# This script builds the production Android app bundle (AAB)

echo "🚀 Building Vantage Android App..."
echo ""

# Step 1: Build web assets
echo "📦 Step 1/3: Building web assets with Vite..."
npm run build

if [ $? -ne 0 ]; then
    echo "❌ Build failed! Check the errors above."
    exit 1
fi

echo "✅ Web assets built successfully!"
echo ""

# Step 2: Sync to Android
echo "🔄 Step 2/3: Syncing to Android project..."
npx cap sync android

if [ $? -ne 0 ]; then
    echo "❌ Sync failed! Check the errors above."
    exit 1
fi

echo "✅ Synced to Android successfully!"
echo ""

# Step 3: Open in Android Studio
echo "📱 Step 3/3: Opening Android Studio..."
echo ""
echo "Next steps in Android Studio:"
echo "1. Wait for Gradle sync to complete"
echo "2. Go to Build > Generate Signed Bundle / APK"
echo "3. Select 'Android App Bundle'"
echo "4. Use your keystore to sign the build"
echo "5. Select 'release' build type"
echo "6. Build and save the .aab file"
echo ""

npx cap open android

echo "✅ Android Studio should now be open!"


