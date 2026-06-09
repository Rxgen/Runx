# RunX — High-Accuracy Running Tracker

A clean, production-ready React Native (Expo) running tracker app built for Android (Google Play Store).

---

## 🗂 Project Structure

```
RunX/
├── app/                        # Expo Router screens
│   ├── _layout.tsx             # Root layout (fonts, navigation)
│   ├── (tabs)/
│   │   ├── _layout.tsx         # Bottom tab navigator
│   │   ├── index.tsx           # Home tab
│   │   ├── history.tsx         # History tab
│   │   └── profile.tsx         # Profile tab
│   ├── tracking.tsx            # Live run screen
│   └── run-summary.tsx         # Post-run summary
│
├── src/
│   ├── screens/                # All screen components
│   │   ├── HomeScreen.tsx
│   │   ├── TrackingScreen.tsx
│   │   ├── RunSummaryScreen.tsx
│   │   ├── HistoryScreen.tsx
│   │   └── ProfileScreen.tsx
│   ├── hooks/
│   │   ├── useGPS.ts           # Kalman-filtered GPS hook
│   │   └── useTimer.ts         # Run clock hook
│   ├── store/
│   │   └── runStore.ts         # Zustand global state + AsyncStorage persistence
│   ├── utils/
│   │   └── gps.ts              # Haversine, Kalman filter, pace/distance math
│   └── theme/
│       └── index.ts            # Colors, fonts, spacing tokens
│
├── app.json                    # Expo config + Android permissions
└── package.json
```

---

## ⚡ Quick Start

### 1. Install dependencies
```bash
cd RunX
npm install

# Add Google Fonts
npx expo install @expo-google-fonts/barlow @expo-google-fonts/barlow-condensed expo-font expo-splash-screen
```

### 2. Run on Android device/emulator
```bash
npx expo start --android
```

### 3. Run on iOS (Mac only)
```bash
npx expo start --ios
```

---

## 📍 GPS Accuracy — How It Works

RunX uses a **3-layer accuracy system**:

### Layer 1 — Hardware Mode
Uses `Location.Accuracy.BestForNavigation` — the highest accuracy Expo exposes. This activates GPS + GLONASS + barometer fusion on supported hardware.

### Layer 2 — Kalman Filter Smoothing
Every GPS fix is run through a **Kalman filter** (`src/utils/gps.ts → kalmanUpdate`). This:
- Removes jitter/bounce from staying still
- Smooths path when GPS signal degrades briefly
- Weighted by the reported accuracy of each fix

### Layer 3 — Movement Validation
Before accepting a new point, `isValidMovement()` checks:
- Distance < 2m → **rejected** (stationary noise)
- Speed > 50 m/s (180 km/h) → **rejected** (GPS glitch / teleport)

This combination eliminates the "GPS drift" that makes cheap trackers count extra distance when you're standing still.

---

## 🏃 Key Features

| Feature | Detail |
|---|---|
| Live route map | Google Maps with dark style + green polyline |
| Real-time metrics | Distance, pace, heart rate, elapsed time |
| Laps | Tap lap button → auto-calculates split pace |
| Post-run summary | Route map, stats, calories, lap table |
| History | All runs grouped by month |
| Persistence | AsyncStorage via Zustand persist middleware |
| Screen-on lock | `expo-keep-awake` prevents sleep during run |
| Share run | Native share sheet with run summary |

---

## 🏪 Publishing to Google Play Store

### Step 1 — EAS Setup
```bash
npm install -g eas-cli
eas login
eas build:configure
```

### Step 2 — Build AAB (required for Play Store)
```bash
eas build --platform android --profile production
```

### Step 3 — Download & Submit
- Download the `.aab` from expo.dev
- Go to [Google Play Console](https://play.google.com/console)
- Create new app → Production → Upload `.aab`
- Fill in store listing (screenshots, description, icon)
- Content rating → submit for review

### eas.json for production build
```json
{
  "build": {
    "production": {
      "android": {
        "buildType": "app-bundle"
      }
    }
  }
}
```

---

## 📦 Dependencies

| Package | Purpose |
|---|---|
| `expo-location` | GPS with BestForNavigation accuracy |
| `react-native-maps` | Live route map (Google Maps) |
| `expo-keep-awake` | Keep screen on during run |
| `zustand` | Global state management |
| `@react-native-async-storage/async-storage` | Persist run history |
| `date-fns` | Date formatting |
| `expo-router` | File-based navigation |
| `react-native-safe-area-context` | Notch/status bar safe layout |

---

## 🔮 Next Features to Add

- [ ] **Heart Rate** — connect via Bluetooth LE (`react-native-ble-plx`)
- [ ] **Cadence** — accelerometer step detection (`expo-sensors`)
- [ ] **Audio cues** — pace alerts every km (`expo-av`)
- [ ] **Training plans** — structured workout intervals
- [ ] **Offline maps** — tile caching for no-signal runs
- [ ] **Wearable sync** — Wear OS companion app
