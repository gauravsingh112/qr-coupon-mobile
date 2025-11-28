# Building APK for QR Coupon Mobile App

## Quick Build Guide

### Option 1: EAS Build (Recommended - Cloud Build)

1. **Install EAS CLI:**
   ```bash
   npm install -g eas-cli
   ```

2. **Login to Expo:**
   ```bash
   eas login
   ```

3. **Configure the project:**
   ```bash
   eas build:configure
   ```

4. **Build APK:**
   ```bash
   eas build -p android --profile preview
   ```

5. **Download APK:**
   - Once build completes, you'll get a download link
   - Download and install on your Android device

### Option 2: Local Build (Requires Android Studio)

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Prebuild:**
   ```bash
   npx expo prebuild
   ```

3. **Build APK:**
   ```bash
   cd android
   ./gradlew assembleRelease
   ```

4. **Find APK at:**
   ```
   android/app/build/outputs/apk/release/app-release.apk
   ```

### Option 3: Development Build (Fastest for Testing)

1. **Install Expo Go** on your Android device
2. **Run:** `npm start`
3. **Scan QR code** with Expo Go app
4. No APK needed - runs directly!

## Notes

- **EAS Build** is easiest but requires Expo account (free)
- **Local Build** requires Android Studio setup
- **Expo Go** is fastest for testing but requires the app

## Recommended: Use EAS Build

Run these commands in the mobile-app folder:

```bash
npm install -g eas-cli
eas login
eas build:configure
eas build -p android --profile preview
```

The build will happen in the cloud and give you a download link for the APK!
