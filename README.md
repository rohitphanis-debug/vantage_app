# ⚡ Vantage - Sports Intelligence Platform

<div align="center">

![Version](https://img.shields.io/badge/version-1.0.0-2dd4bf)
![Platform](https://img.shields.io/badge/platform-iOS%20%7C%20Android-blue)
![React](https://img.shields.io/badge/React-19.2.0-61dafb)
![License](https://img.shields.io/badge/license-Private-red)

**Live cricket scores, AI predictions, and deep sports analytics**

[Quick Start](#-quick-start) • [Documentation](#-documentation) • [Deploy](#-deployment)

</div>

---

## 🎯 About Vantage

Vantage is a modern sports analytics platform providing real-time cricket scores, AI-powered predictions, and market intelligence. Built with React and designed for mobile-first experiences on iOS and Android.

### ✨ Features

- 🏏 **Live Match Center** - Real-time scorecards with ball-by-ball updates
- 📊 **Smart Analytics** - AI-powered predictions and insights
- 📈 **Market Intelligence** - Track player values and performance trends
- ⚡ **Real-Time Updates** - Live ticker tape with breaking news
- 🎨 **Beautiful Design** - Electric Teal themed, dark mode optimized
- 📱 **Mobile Ready** - Native iOS and Android apps

---

## 🚀 Quick Start

### Development Server

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Visit http://localhost:3000

### Build for Production

```bash
# Build web app
npm run build

# Preview production build
npm run preview
```

---

## 📱 Mobile Apps

This project is ready to deploy to both iOS and Android app stores using Capacitor.

### Quick Commands

```bash
# Build and open in Android Studio
npm run cap:android

# Build and open in Xcode (Mac only)
npm run cap:ios

# Just sync changes to mobile projects
npm run cap:sync
```

### Automated Build Scripts

```bash
# Build Android app (opens Android Studio)
./build-android.sh

# Build iOS app (opens Xcode, Mac only)
./build-ios.sh
```

---

## 📖 Documentation

### For Developers
- **Development Setup** - See below
- **Architecture** - React 19 + Vite + Capacitor + Tailwind CSS
- **Components** - See `/src/App.jsx`

### For Deployment
- **[NEXT_STEPS_SUMMARY.md](./NEXT_STEPS_SUMMARY.md)** - ⭐ START HERE - Complete non-technical guide
- **[DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md)** - Comprehensive 300+ line deployment guide
- **[BUILD_QUICK_START.md](./BUILD_QUICK_START.md)** - Quick reference for building apps

---

## 🛠️ Tech Stack

### Frontend
- **React 19.2** - UI library
- **Vite 5** - Build tool and dev server
- **Tailwind CSS 4** - Utility-first styling
- **Lucide React** - Icon library

### Mobile
- **Capacitor 7** - Native app wrapper
- **iOS** - Native iOS project
- **Android** - Native Android project

### Design System
- **Primary Color:** Electric Teal (#2dd4bf)
- **Background:** Deep Void (#020617)
- **Typography:** System fonts (San Francisco, Roboto)
- **Theme:** Dark mode with teal accents

---

## 📂 Project Structure

```
vantage-app/
├── src/
│   ├── App.jsx              # Main application component
│   ├── main.jsx            # React entry point
│   └── index.css           # Global styles (Tailwind)
├── android/                # Android native project
├── ios/                    # iOS native project
├── dist/                   # Production build output
├── public/
│   ├── icon.svg           # App icon (Electric Teal design)
│   └── ...                # Static assets
├── build-android.sh       # Android build automation
├── build-ios.sh          # iOS build automation
├── capacitor.config.json  # Mobile app configuration
├── vite.config.js        # Vite configuration
├── tailwind.config.js    # Tailwind configuration
└── package.json          # Dependencies and scripts
```

---

## 🔧 Development

### Prerequisites

- Node.js 18+ and npm
- For Android builds: Android Studio
- For iOS builds: Mac with Xcode

### Install Dependencies

```bash
npm install
```

### Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build production bundle |
| `npm run preview` | Preview production build |
| `npm run cap:sync` | Sync changes to mobile projects |
| `npm run cap:android` | Build and open Android Studio |
| `npm run cap:ios` | Build and open Xcode |
| `npm run android:run` | Run on Android device/emulator |
| `npm run ios:run` | Run on iOS simulator/device |

### Making Changes

1. Edit React components in `/src`
2. Changes hot-reload automatically
3. To update mobile apps:
   ```bash
   npm run cap:sync
   ```

---

## 📱 App Configuration

### App Details
- **Name:** Vantage
- **Package ID:** `com.vantage.sports`
- **Version:** 1.0.0
- **Platforms:** iOS 13+, Android 5.0+

### Capacitor Configuration

See `capacitor.config.json` for mobile app settings:
- Bundle configuration
- Splash screen (2s, dark themed)
- Status bar (dark style)
- Android HTTPS scheme

---

## 🚢 Deployment

### Ready to Deploy?

1. **Read this first:** [NEXT_STEPS_SUMMARY.md](./NEXT_STEPS_SUMMARY.md)
   - Complete roadmap for non-developers
   - Timeline and cost breakdown
   - Step-by-step checklist

2. **Technical guide:** [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md)
   - Play Store submission guide
   - App Store submission guide
   - Troubleshooting tips

3. **Quick build:** [BUILD_QUICK_START.md](./BUILD_QUICK_START.md)
   - Fast reference for building
   - Command quick reference

### Store Requirements

#### Google Play Store
- $25 one-time registration fee
- Privacy policy URL
- App screenshots (4-8 recommended)
- Signed AAB file

#### Apple App Store
- $99/year Developer Program
- Mac with Xcode
- Privacy policy URL
- Screenshots for multiple device sizes
- App signed and archived

---

## 🎨 Design Philosophy

### Brand Identity
- **Electric Teal** - Energy, precision, technology
- **Deep Void** - Premium, focused, immersive
- **Clean Typography** - San Francisco/Roboto system fonts
- **Minimal UI** - Content-first, distraction-free

### Mobile-First
- Optimized for portrait orientation
- Touch-friendly interactive elements
- Bottom navigation for easy reach
- Responsive layouts

### Performance
- Under 250KB JS bundle (gzipped)
- Fast initial load
- Smooth 60fps animations
- Efficient re-renders

---

## 📊 Features Deep Dive

### Live Match Scorecard
- Real-time score updates
- Ball-by-ball commentary
- Batter statistics (runs, balls, SR)
- Bowler statistics (overs, runs, wickets)
- Win probability indicator

### Analytics Dashboard
- Win probability trends
- Expected score predictions
- Run rate analysis
- Partnership tracking

### Market Movers
- Player fantasy valuations
- Impact index rankings
- Performance metrics
- Trend indicators (+/-)

### Premium Features (Coming Soon)
- Advanced predictions
- Real-time alerts
- Ad-free experience
- Exclusive insights

---

## 🔐 Security & Privacy

### Data Collection
Currently, the app collects minimal data:
- No personal information
- No user tracking
- No third-party analytics (yet)

Before launching, you MUST:
- Create a privacy policy
- Host it publicly
- Link it in store listings

Tools: [Termly.io](https://termly.io), [PrivacyPolicies.com](https://www.privacypolicies.com)

---

## 🐛 Troubleshooting

### Development Issues

**Vite dev server won't start:**
```bash
rm -rf node_modules package-lock.json
npm install
```

**Port 3000 already in use:**
```bash
# Kill the process
lsof -ti:3000 | xargs kill -9
```

### Mobile Build Issues

**Android Gradle errors:**
```bash
cd android
./gradlew clean
cd ..
npm run cap:sync
```

**iOS CocoaPods errors:**
```bash
cd ios/App
pod deintegrate
pod install
cd ../..
npm run cap:sync
```

**Capacitor sync errors:**
```bash
npm run build  # Make sure dist/ exists
npx cap sync
```

---

## 🚀 Roadmap

### Version 1.0 (Current)
- ✅ Live match scorecards
- ✅ Analytics dashboard
- ✅ Market movers
- ✅ iOS and Android apps
- ✅ Store-ready builds

### Version 1.1 (Next)
- [ ] Multiple match support
- [ ] Pull-to-refresh
- [ ] Push notifications
- [ ] Match alerts
- [ ] Share functionality

### Version 2.0 (Future)
- [ ] User authentication
- [ ] Premium subscriptions
- [ ] Personalized feeds
- [ ] Fantasy integration
- [ ] Social features

---

## 📄 License

**Private & Proprietary**

This software is private property. All rights reserved.  
Not licensed for public use, modification, or distribution.

© 2025 Vantage Sports. All rights reserved.

---

## 🤝 Support

### Need Help?

1. **Check the guides:**
   - [NEXT_STEPS_SUMMARY.md](./NEXT_STEPS_SUMMARY.md) - Non-technical guide
   - [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) - Technical guide
   - [BUILD_QUICK_START.md](./BUILD_QUICK_START.md) - Quick reference

2. **For development issues:**
   - Check Capacitor docs: https://capacitorjs.com/docs
   - React docs: https://react.dev
   - Vite docs: https://vitejs.dev

3. **For store submission:**
   - Google Play Help: https://support.google.com/googleplay/android-developer
   - App Store Connect: https://developer.apple.com/help/app-store-connect/

4. **Hire help:**
   - Upwork: Post job for "Capacitor deployment"
   - Fiverr: Search "mobile app deployment"
   - Expected cost: $350-600 for both platforms

---

## 🎉 Ready to Launch?

Your app is **technically complete** and ready for deployment!

**Next steps:**
1. Read [NEXT_STEPS_SUMMARY.md](./NEXT_STEPS_SUMMARY.md)
2. Create privacy policy
3. Register developer accounts
4. Follow deployment guides
5. Submit to stores
6. Launch! 🚀

---

<div align="center">

**Built with ❤️ for cricket fans worldwide**

⚡ **Vantage** - *Sports Intelligence Platform*

</div>
