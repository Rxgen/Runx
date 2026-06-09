# RunX — VS Code Setup Guide (Windows)

## What You Need (One-Time Install)

1. **Node.js** → https://nodejs.org  (download LTS version)
2. **Android Studio** → https://developer.android.com/studio
3. **VS Code** → https://code.visualstudio.com
4. **Expo Go app** on your Android phone → Play Store

---

## Step 1 — Open in VS Code

```
File → Open Folder → select the RunX folder
```

Then open the **Terminal** inside VS Code:
```
View → Terminal   (or press Ctrl + ` )
```

---

## Step 2 — Install all packages

Paste this in the VS Code terminal:

```bash
npm install
```

Wait for it to finish (downloads all dependencies).

---

## Step 3 — Start the app

### Option A — Run on your Android PHONE (easiest, no emulator needed)

```bash
npx expo start
```

A **QR code** appears in the terminal.  
Open **Expo Go** on your phone → tap **Scan QR Code** → app loads instantly.

> ⚠️ Your phone and PC must be on the same Wi-Fi network.

---

### Option B — Run on Android Emulator (needs Android Studio)

**First-time emulator setup:**
1. Open Android Studio
2. Go to **Device Manager** (right sidebar icon)
3. Click **Create Device** → Pixel 7 → API 34 → Finish
4. Click the ▶ Play button to start the emulator
5. Wait for it to fully boot (shows Android home screen)

Then in VS Code terminal:
```bash
npx expo start --android
```

The app opens automatically in the emulator.

---

### Option C — Run in Web Browser (limited, no GPS/maps)

```bash
npx expo start --web
```

Opens at http://localhost:8081 — good for checking UI only.

---

## Common Errors & Fixes

| Error | Fix |
|---|---|
| `expo-asset cannot be found` | Run `npm install` again |
| `Unable to find expo in this project` | Run `npm install expo` |
| `SDK Version mismatch` | Run `npx expo install --fix` |
| `Port 8081 already in use` | Run `npx expo start --port 8082` |
| `ANDROID_HOME not set` | See Android Studio setup below |
| QR code doesn't work | Make sure phone + PC are on same WiFi |

---

## Android Studio ANDROID_HOME Setup (Windows)

If you get `ANDROID_HOME not set`:

1. Open **Android Studio** → SDK Manager
2. Copy the **Android SDK Location** path (e.g. `C:\Users\YourName\AppData\Local\Android\Sdk`)
3. Press Win + S → search **Environment Variables**
4. Under System Variables → New:
   - Name: `ANDROID_HOME`
   - Value: paste the path above
5. Also add to **Path**: `%ANDROID_HOME%\platform-tools`
6. Restart VS Code

---

## Recommended VS Code Extensions

Install these for a better experience:

- **React Native Tools** (Microsoft)
- **Expo Tools** (Expo)
- **TypeScript** (already built-in)
- **Prettier** (code formatter)

Install via: `Ctrl+Shift+X` → search name → Install

---

## File Structure Quick Reference

```
RunX/
├── app/               ← screens (Expo Router)
│   ├── (tabs)/        ← bottom tab screens
│   ├── tracking.tsx   ← live run screen
│   └── run-summary.tsx
├── src/
│   ├── screens/       ← screen components
│   ├── hooks/         ← useGPS, useTimer
│   ├── store/         ← app state (Zustand)
│   ├── utils/gps.ts   ← Haversine + Kalman filter
│   └── theme/         ← colors, fonts, spacing
├── package.json
└── app.json
```

## Making Changes

- Edit any file in `src/screens/` → app **hot reloads instantly** (no restart needed)
- Edit `src/theme/index.ts` to change colors globally
- Edit `src/utils/gps.ts` to tune GPS accuracy settings
