# QR Coupon System - Mobile App

A React Native mobile application for the QR Coupon System, built with Expo.

## Features

- 📱 **Dual Role Authentication** - Separate login for Admin and Cashier
- 📷 **QR Code Scanner** - Scan and redeem coupons instantly
- 📊 **Admin Dashboard** - View analytics and manage campaigns
- 💼 **Cashier Dashboard** - Quick access to scan coupons
- 🎨 **Modern UI** - Beautiful gradients and animations
- 🌙 **Dark Theme** - Eye-friendly dark interface

## Screenshots

<p align="center">
  <img src="./assets/screenshots/login.png" width="30%" alt="Login Screen" />
  <img src="./assets/screenshots/admin_dashboard.png" width="30%" alt="Admin Dashboard" />
  <img src="./assets/screenshots/cashier_dashboard.png" width="30%" alt="Cashier Dashboard" />
</p>

## Tech Stack

- **React Native** with Expo
- **React Navigation** for routing
- **Expo Barcode Scanner** for QR scanning
- **Expo Linear Gradient** for beautiful UI
- **Context API** for state management

## Installation

1. **Install dependencies:**
   ```bash
   cd mobile-app
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm start
   ```

3. **Run on your device:**
   - Install **Expo Go** app on your phone
   - Scan the QR code from the terminal
   - Or press `a` for Android emulator, `i` for iOS simulator

## Demo Credentials

### Admin Login
- Email: `admin@demo.com`
- Password: `demo123`

### Cashier Login
- Email: `cashier@demo.com`
- Password: `demo123`

## Project Structure

```
mobile-app/
├── src/
│   ├── context/
│   │   └── AuthContext.js      # Authentication context
│   └── screens/
│       ├── LoginScreen.js       # Role selection & login
│       ├── AdminDashboard.js    # Admin dashboard
│       ├── CashierDashboard.js  # Cashier dashboard
│       └── QRScannerScreen.js   # QR code scanner
├── App.js                       # Main app with navigation
└── package.json
```

## Screens

### Login Screen
- Role selection (Admin/Cashier)
- Email and password authentication
- Beautiful gradient cards

### Admin Dashboard
- Analytics overview with stats
- Quick action cards
- Logout functionality

### Cashier Dashboard
- Large scan button for quick access
- Recent coupons list
- Redemption status tracking

### QR Scanner
- Real-time QR code scanning
- Camera permission handling
- Redemption confirmation

## Building for Production

### Android
```bash
npm run android
```

### iOS
```bash
npm run ios
```

## Notes

- Requires camera permissions for QR scanning
- Works on both iOS and Android
- Optimized for mobile devices

## Support

For issues or questions, contact: sgteamdev@gmail.com

---

**SG TEAM** © 2025 - All rights reserved
