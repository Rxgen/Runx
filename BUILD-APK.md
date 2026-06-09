# Build RunX APK (install on your phone)

Use **EAS Build** (Expo’s cloud build). You get a downloadable `.apk` without installing Android Studio locally.

## One-time setup

### 1. Create a free Expo account

https://expo.dev/signup

### 2. Install EAS CLI and log in

```bash
npm install -g eas-cli
eas login
```

### 3. Link this project to Expo

From the `RunX` folder:

```bash
cd D:\RunX
eas build:configure
```

Accept the prompts. This adds a `projectId` under `expo.extra` in `app.json`.

### 4. Google Maps (required for maps in the release app)

RunX uses Google Maps on the tracking screens. For a standalone APK you need an API key:

1. [Google Cloud Console](https://console.cloud.google.com/) → create/select a project  
2. Enable **Maps SDK for Android**  
3. Create an API key (restrict it to Android + package `com.runx.tracker`)  
4. In `app.json`, under `expo.android`, add:

```json
"config": {
  "googleMaps": {
    "apiKey": "YOUR_ANDROID_MAPS_API_KEY"
  }
}
```

Without this, the app installs but maps may be blank.

---

## Build the APK

```bash
cd D:\RunX
npm run build:apk
```

Or:

```bash
eas build --platform android --profile preview
```

- First build may ask to generate an Android keystore — choose **Yes** (Expo stores it for you).  
- Wait on [expo.dev](https://expo.dev) (about 10–20 minutes).  
- When finished, open the build page and **Download** the `.apk`.

---

## Install on your Android phone

1. Copy the `.apk` to the phone (USB, email, Drive, etc.).  
2. Open the file → allow **Install unknown apps** if prompted.  
3. Install and open **RunX**.

Optional with USB debugging:

```bash
adb install path\to\your.apk
```

---

## Later: Google Play Store

Play Store requires an **AAB**, not APK:

```bash
npm run build:play
```

Upload the `.aab` from expo.dev to [Google Play Console](https://play.google.com/console).

Bump `version` and `android.versionCode` in `app.json` for each store release.
