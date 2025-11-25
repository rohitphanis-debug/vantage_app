# 🚀 Quick Start: Building for App Stores

## For Android (Google Play Store)

### Easy Way - Using Build Script
```bash
./build-android.sh
```

This script will:
1. Build your web app
2. Sync to Android project
3. Open Android Studio

Then in Android Studio:
1. Wait for Gradle sync
2. Go to `Build` > `Generate Signed Bundle / APK`
3. Select `Android App Bundle` (.aab file)
4. Sign with your keystore
5. Choose `release` build variant
6. Build!

Your `.aab` file will be at: `android/app/release/app-release.aab`

### Manual Way
```bash
npm run build
npx cap sync android
npx cap open android
```

---

## For iOS (Apple App Store)

### Prerequisites
- ✅ Mac computer
- ✅ Xcode installed
- ✅ Apple Developer account ($99/year)

### Easy Way - Using Build Script
```bash
./build-ios.sh
```

This script will:
1. Build your web app
2. Install iOS dependencies
3. Sync to iOS project
4. Open Xcode

Then in Xcode:
1. Select your Apple Developer team in Signing
2. Select `Any iOS Device` or connected device
3. Go to `Product` > `Archive`
4. Wait for archive (5-10 min)
5. In Organizer: `Distribute App` > `App Store Connect`
6. Upload!

### Manual Way
```bash
npm run build
cd ios/App && pod install && cd ../..
npx cap sync ios
npx cap open ios
```

---

## 📋 Before You Build Checklist

- [ ] Privacy policy URL ready
- [ ] Google Play account registered ($25)
- [ ] Apple Developer account registered ($99/year)
- [ ] App screenshots taken (4+ for Android, 3+ per device for iOS)
- [ ] App descriptions written
- [ ] Keystore created and backed up (Android)

---

## 🆘 Need Help?

See the complete guide: **[DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md)**

This has:
- Step-by-step instructions for everything
- Troubleshooting tips
- Store listing requirements
- Post-launch checklist

---

## ⚡ Quick Commands

```bash
# Build production web app
npm run build

# Sync to both platforms
npx cap sync

# Open in Android Studio
npx cap open android

# Open in Xcode (Mac only)
npx cap open ios

# Run on Android device/emulator
npx cap run android

# Run on iOS simulator (Mac only)
npx cap run ios
```

---

## 🔑 Important Files

- `android/app/release/app-release.aab` - Your Android app bundle for Play Store
- `vantage-keystore.jks` - Your Android signing key (BACKUP THIS!)
- `DEPLOYMENT_GUIDE.md` - Complete deployment guide
- `capacitor.config.json` - App configuration

---

## 📱 Your App Info

- **App Name:** Vantage
- **Package ID:** com.vantage.sports
- **Version:** 1.0.0

---

**Ready to build? Run `./build-android.sh` or `./build-ios.sh`!**


