# Mobile App - React Native with Expo

This is a React Native mobile application extending your web backend with iOS and Android support.

## 🚀 Features

- **Splash Screen**: Professional splash screen on app launch
- **Authentication Flow**: 
  - Login with email and password
  - Sign up as individual or organization
  - Password strength indicator
- **Secure Token Management**: JWT tokens stored securely using Expo Secure Store
- **API Integration**: Axios with request/response interceptors
- **Form Validation**: Email, password, and name validation
- **Error Handling**: Comprehensive error handling and user feedback
- **TypeScript**: Full TypeScript support for type safety
- **Industry Standards**: Following React Native best practices and patterns

## 📋 Prerequisites

- Node.js 20.x or higher
- Xcode 15+ (for iOS development)
- Expo CLI: `npm install -g expo-cli`
- iOS Simulator or physical device

## 🔧 Setup Instructions

### 1. Configure Your Backend URL

Edit `src/config/env.ts` and update the API base URL:

```typescript
DEVELOPMENT: {
  baseURL: 'http://YOUR_BACKEND_URL/api',
  timeout: 30000,
},
```

For iOS Simulator to connect to localhost on your Mac:
```
baseURL: 'http://localhost:3000/api'
```

### 2. Install Dependencies

All dependencies are already installed, but if needed:

```bash
cd MobileApp
npm install
```

### 3. Update API Constants

Edit `src/constants/api.ts` and set your API endpoints:

```typescript
export const API_BASE_URL = 'http://your-backend-url.com/api';
```

### 4. iOS Simulator Setup

Before running on iOS, ensure you have the necessary iOS simulator:

```bash
# Check available simulators
xcrun simctl list devices

# Create a new simulator if needed
xcrun simctl create "iPhone 15" com.apple.CoreSimulator.SimDeviceType.iPhone-15 com.apple.CoreSimulator.SimRuntime.iOS-18-0
```

## 🏃 Running the App

### iOS Simulator

```bash
npm run ios
```

This will:
1. Build the app
2. Start the Expo development server
3. Launch the app in the iOS simulator

### Android Emulator

```bash
npm run android
```

### Web (for testing)

```bash
npm run web
```

## 🛠️ Project Structure

```
MobileApp/
├── src/
│   ├── components/           # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── TextInputField.tsx
│   │   └── SplashScreen.tsx
│   ├── screens/             # App screens
│   │   ├── LoginScreen.tsx
│   │   ├── SignUpTypeScreen.tsx
│   │   ├── SignUpFormScreen.tsx
│   │   └── HomeScreen.tsx
│   ├── context/             # Global state management
│   │   └── AuthContext.tsx
│   ├── services/            # API service
│   │   └── api.ts
│   ├── navigation/          # Navigation setup
│   │   ├── AuthStack.tsx
│   │   ├── AppStack.tsx
│   │   └── index.tsx
│   ├── constants/           # App constants
│   │   ├── api.ts
│   │   └── theme.ts
│   ├── utils/              # Utility functions
│   │   └── validation.ts
│   └── config/             # Configuration
│       └── env.ts
├── app.json                # Expo configuration
└── package.json            # Dependencies
```

## 📱 Testing the Auth Flow

### Test Login

1. Launch the app - you'll see the splash screen
2. On the login screen, enter:
   - Email: your test email
   - Password: your test password
3. The app will call your backend login API

### Test Sign Up

1. From login screen, tap "Sign up"
2. Select account type (Individual or Organization)
3. Fill in the form with:
   - First Name & Last Name
   - Email
   - Password (with strength indicator)
   - Confirm Password
   - Organization Name (if organization type)
4. Tap "Create Account"

## 🔐 Security Features

- **Secure Token Storage**: JWT tokens stored in secure storage (not localStorage)
- **Token Refresh**: Automatic token refresh with 401 interceptor
- **Password Strength**: Visual indicator for password strength
- **Input Validation**: Email, password, and name validation
- **Error Handling**: Secure error messages without exposing backend details

## 📊 API Integration Details

### Authentication API Endpoints Expected

The app expects these endpoints from your backend:

```
POST /auth/login
  Request: { email, password }
  Response: { token, user }

POST /auth/signup
  Request: { email, password, firstName, lastName, type, organizationName? }
  Response: { token, user }

POST /auth/refresh
  Response: { token }

POST /auth/logout
```

### Response Format

User object expected:
```json
{
  "id": "user-id",
  "email": "user@example.com",
  "firstName": "John",
  "lastName": "Doe",
  "type": "individual|organization",
  "organizationName": "Company Name (if org)",
  "createdAt": "2025-01-01T00:00:00Z"
}
```

## 🎨 Theme Customization

Edit `src/constants/theme.ts` to customize:

- **Colors**: Primary, secondary, errors, grayscale
- **Spacing**: Component padding and margins
- **Typography**: Font sizes and weights
- **Border Radius**: Component corner radius
- **Shadows**: Elevation and shadow styles

## 🚨 Debugging

### Enable Debug Mode

In `src/services/api.ts`, you can add logging:

```typescript
console.log('API Request:', config);
console.log('API Response:', response);
```

### Check Network Requests

Use Expo DevTools:
1. Shake your device or press `m` in the terminal
2. Select "Show DevTools" or "Network Inspector"

### Check Stored Data

```typescript
// In your component
import * as SecureStore from 'expo-secure-store';

const token = await SecureStore.getItemAsync('auth_token');
console.log('Stored Token:', token);
```

## 📦 Build for Production

### iOS

```bash
# Build for iOS
eas build --platform ios --profile preview

# Or for production
eas build --platform ios --profile production
```

### Android

```bash
# Build for Android
eas build --platform android --profile preview

# Or for production
eas build --platform android --profile production
```

## 🆘 Common Issues

### Connection Refused Error

**Problem**: `Network error. Please check your connection.`

**Solution**: 
- Make sure your backend is running
- Update the API base URL in `src/config/env.ts`
- For iOS simulator localhost: use `http://localhost:3000` (not `127.0.0.1`)

### CORS Errors

**Problem**: CORS errors in network requests

**Solution**: 
- Ensure your backend CORS headers allow mobile app requests
- Add necessary CORS headers to your backend

### Timeout Errors

**Problem**: Requests timing out

**Solution**:
- Increase timeout in `src/constants/api.ts`
- Check if backend is slow or unresponsive
- Check network connectivity

## 📚 Additional Resources

- [Expo Documentation](https://docs.expo.dev/)
- [React Navigation Documentation](https://reactnavigation.org/)
- [React Native Documentation](https://reactnative.dev/)
- [TypeScript Documentation](https://www.typescriptlang.org/)

## 🤝 Next Steps

1. ✅ Backend API validation (test all endpoints)
2. ✅ Add additional screens as needed
3. ✅ Implement deeper app functionality
4. ✅ Add push notifications
5. ✅ Implement offline support
6. ✅ Add analytics

## 📝 Notes

- The app uses Expo for development - this makes it easier to test on simulator/device
- All code is written in TypeScript for better type safety
- The app follows clean architecture patterns with separation of concerns
- Environment configuration is ready for development, staging, and production

---

**Happy Coding! 🚀**

For any questions or issues, refer to the comments in the source code.
