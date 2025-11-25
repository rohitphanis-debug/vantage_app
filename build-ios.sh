#!/bin/bash

# Vantage App - iOS Build Script
# This script builds the production iOS app (requires Mac with Xcode)

echo "🍎 Building Vantage iOS App..."
echo ""

# Check if running on Mac
if [[ "$OSTYPE" != "darwin"* ]]; then
    echo "❌ Error: iOS builds require macOS with Xcode installed"
    echo "You are running on: $OSTYPE"
    exit 1
fi

# Check if Xcode is installed
if ! command -v xcodebuild &> /dev/null; then
    echo "❌ Error: Xcode is not installed"
    echo "Please install Xcode from the Mac App Store"
    exit 1
fi

# Step 1: Build web assets
echo "📦 Step 1/4: Building web assets with Vite..."
npm run build

if [ $? -ne 0 ]; then
    echo "❌ Build failed! Check the errors above."
    exit 1
fi

echo "✅ Web assets built successfully!"
echo ""

# Step 2: Install CocoaPods dependencies
echo "📚 Step 2/4: Installing iOS dependencies..."
cd ios/App
pod install

if [ $? -ne 0 ]; then
    echo "⚠️  Warning: CocoaPods install had issues. Continuing anyway..."
fi

cd ../..
echo "✅ iOS dependencies installed!"
echo ""

# Step 3: Sync to iOS
echo "🔄 Step 3/4: Syncing to iOS project..."
npx cap sync ios

if [ $? -ne 0 ]; then
    echo "❌ Sync failed! Check the errors above."
    exit 1
fi

echo "✅ Synced to iOS successfully!"
echo ""

# Step 4: Open in Xcode
echo "📱 Step 4/4: Opening Xcode..."
echo ""
echo "Next steps in Xcode:"
echo "1. Select 'Any iOS Device' or your connected device"
echo "2. Go to Product > Archive"
echo "3. Wait for archive to complete (5-10 minutes)"
echo "4. In Organizer, click 'Distribute App'"
echo "5. Select 'App Store Connect' and upload"
echo ""

npx cap open ios

echo "✅ Xcode should now be open!"


