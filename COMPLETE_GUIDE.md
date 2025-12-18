# 🚀 React Native Mobile App - Complete Setup Guide

## Project Overview

Your React Native mobile app is now ready! It includes:

✅ **Splash Screen** - Professional intro screen  
✅ **Login Screen** - Email/password authentication  
✅ **Sign Up Flow** - Individual or Organization account creation  
✅ **Authentication Context** - Global auth state management  
✅ **Secure Token Storage** - JWT tokens stored securely  
✅ **API Integration** - Axios with interceptors  
✅ **Form Validation** - Email, password, and name validation  
✅ **Navigation** - React Navigation with auth stack  
✅ **TypeScript** - Full type safety  
✅ **Professional UI** - Production-ready components  

---

## 🔧 Critical Configuration - UPDATE THIS FIRST!

### Step 1: Set Your Backend URL

**File**: `src/config/env.ts`

```typescript
const API_CONFIG = {
  DEVELOPMENT: {
    baseURL: 'http://localhost:3000/api',  // ← UPDATE THIS
    timeout: 30000,
  },
  // ... other configs
};
```

### For iOS Simulator Connecting to Local Backend

If your backend runs on localhost on your Mac:

```typescript
baseURL: 'http://localhost:3000/api'  // Works from iOS Simulator
```

❌ **DO NOT USE**: `http://127.0.0.1:3000/api` (won't work on simulator)

### For Remote Backend

```typescript
baseURL: 'https://api.yourdomain.com/api'
```

---

## 📋 Backend API Requirements

Your backend must provide these endpoints:

### 1. Login Endpoint
```
POST /auth/login

Request Body:
{
  "email": "user@example.com",
  "password": "password123"
}

Response (200 OK):
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "user-123",
    "email": "user@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "type": "individual",
    "createdAt": "2025-01-01T00:00:00Z"
  }
}

Error Response (400/401):
{
  "message": "Invalid email or password"
}
```

### 2. Sign Up Endpoint
```
POST /auth/signup

Request Body (Individual):
{
  "email": "user@example.com",
  "password": "password123",
  "firstName": "John",
  "lastName": "Doe",
  "type": "individual"
}

Request Body (Organization):
{
  "email": "admin@company.com",
  "password": "password123",
  "firstName": "Company",
  "lastName": "Admin",
  "type": "organization",
  "organizationName": "Acme Corp"
}

Response (201 Created):
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "user-456",
    "email": "user@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "type": "individual",
    "createdAt": "2025-01-01T00:00:00Z"
  }
}

Error Responses:
409 Conflict:
{
  "message": "User with this email already exists"
}

400 Bad Request:
{
  "message": "Validation error message"
}
```

### 3. Refresh Token Endpoint (Optional but Recommended)
```
POST /auth/refresh

Header: Authorization: Bearer <token>

Response (200 OK):
{
  "token": "new_jwt_token_here"
}
```

### 4. Logout Endpoint (Optional)
```
POST /auth/logout

Header: Authorization: Bearer <token>

Response (200 OK):
{
  "message": "Logged out successfully"
}
```

---

## ▶️ Running the App

### Prerequisites
```bash
# Install Expo CLI globally
npm install -g expo-cli

# Ensure you have Node 20.x
node --version  # Should be v20.x.x
```

### Start iOS Simulator

```bash
cd /Users/nithinraj/Desktop/code/MobileApp

# Option 1: Start in watch mode
npm run ios

# Option 2: Manual start
npx expo start --ios

# Option 3: Start normally and press 'i' in terminal
npm start
# Then press 'i'
```

### What Happens
1. Terminal shows: `Metro waiting on exp://...`
2. iOS Simulator opens with your app
3. You'll see the splash screen (2 seconds)
4. Then the login screen

### Troubleshooting - App Won't Start

**Error**: "Metro has encountered an error: listen EADDRINUSE `:8081`"

```bash
# Kill existing processes
lsof -i :8081 | grep -v PID | awk '{print $2}' | xargs kill -9

# Then try again
npm run ios
```

---

## 🧪 Testing the App

### Test 1: Login Screen

1. **App starts** → You see:
   - Splash screen for 2 seconds
   - Then login screen appears

2. **Test login flow**:
   - Email: `test@example.com`
   - Password: `Test@123456`
   - Tap "Sign In"
   - Should call your backend `/auth/login` endpoint

3. **Expected after successful login**:
   - User data stored in secure storage
   - Redirected to Home screen
   - Shows user info: Name, email, account type

4. **Test validation**:
   - Try invalid email (e.g., `notanemail`)
   - Shows: "Please enter a valid email address"
   - Try empty password
   - Shows: "Password is required"

### Test 2: Sign Up - Individual Account

1. **From login screen**: Tap "Sign up"

2. **Select Account Type**:
   - Tap "Individual" card
   - Proceeds to form

3. **Fill Individual Form**:
   ```
   First Name: John
   Last Name: Doe
   Email: john@example.com
   Password: MyPass@123456
   Confirm Password: MyPass@123456
   ```

4. **Password Strength Indicator**:
   - Shows 6 bars with color
   - Red (Weak) → Amber (Fair) → Green (Strong)
   - Updates in real-time

5. **Tap "Create Account"**:
   - Calls backend `/auth/signup` with individual data
   - Should receive token and user object
   - Redirected to Home screen

### Test 3: Sign Up - Organization Account

1. **From login screen**: Tap "Sign up"

2. **Select Account Type**:
   - Tap "Organization" card
   - Proceeds to form

3. **Fill Organization Form**:
   ```
   First Name: Company
   Last Name: Admin
   Email: admin@company.com
   Organization Name: Acme Corp
   Password: MyPass@123456
   Confirm Password: MyPass@123456
   ```

4. **Tap "Create Account"**:
   - Calls backend with `organizationName` field
   - Same success flow

### Test 4: Error Handling

1. **Network Error**:
   - Disconnect internet
   - Try to login
   - Shows: "Network error. Please check your connection."

2. **Invalid Credentials**:
   - Wrong password
   - Shows: "Invalid email or password"

3. **User Exists**:
   - Sign up with existing email
   - Shows: "User with this email already exists"

### Test 5: Token Persistence

1. **After successful login**:
   - Close app completely
   - Reopen app
   - Should skip login and show Home screen
   - Token was restored from secure storage

2. **After logout**:
   - Tap "Logout" on Home screen
   - Returns to Login screen
   - Token cleared from storage

---

## 📱 App Navigation Flow

```
Splash Screen (2 seconds)
         ↓
    Is Logged In?
         ↙         ↘
       YES          NO
         ↓           ↓
    Home Screen   Login Screen
         ↓           ↙ ↘
       Logout     Sign In  Sign Up
                          ↙ ↘
                    Individual Organization
                          ↓
                      Form Screen
                          ↓
                      Sign Up
                          ↓
                    Home Screen
```

---

## 🔐 Security Implementation

### Token Storage
- ✅ JWT tokens stored in **Secure Store** (encrypted)
- ❌ NOT in AsyncStorage (which is not secure)
- ❌ NOT in plain text

### Token Refresh
- Automatic 401 handler
- Requests new token if 401 response
- Retries original request with new token
- Logs out if refresh fails

### Password Security
- Password strength indicator (visual feedback)
- Minimum requirements enforced
- Never transmitted in plain text (use HTTPS)
- Confirm password validation

### Input Validation
- Email format validation
- Password complexity validation
- Name length validation
- Organization name validation

---

## 🗂️ Project Structure

```
MobileApp/
├── app/
│   └── _layout.tsx                 # Main app entry point
│
├── src/
│   ├── components/                 # Reusable UI components
│   │   ├── SplashScreen.tsx        # Splash screen component
│   │   ├── Button.tsx              # Custom button component
│   │   ├── TextInputField.tsx      # Text input with validation
│   │   └── index.ts                # Component exports
│   │
│   ├── screens/                    # App screens
│   │   ├── LoginScreen.tsx         # Login with email/password
│   │   ├── SignUpTypeScreen.tsx    # Account type selection
│   │   ├── SignUpFormScreen.tsx    # Sign up form (dynamic)
│   │   ├── HomeScreen.tsx          # Authenticated home screen
│   │   └── index.ts                # Screen exports
│   │
│   ├── context/                    # Global state (Redux alternative)
│   │   └── AuthContext.tsx         # Auth state & reducers
│   │
│   ├── services/                   # Business logic & API
│   │   └── api.ts                  # Axios instance + interceptors
│   │
│   ├── navigation/                 # Navigation configuration
│   │   ├── AuthStack.tsx           # Auth flow navigation
│   │   ├── AppStack.tsx            # App flow navigation
│   │   └── index.tsx               # Root navigator
│   │
│   ├── constants/                  # App constants
│   │   ├── api.ts                  # API endpoints & errors
│   │   └── theme.ts                # Theme (colors, spacing, etc)
│   │
│   ├── utils/                      # Utility functions
│   │   └── validation.ts           # Form validation functions
│   │
│   └── config/                     # Configuration
│       └── env.ts                  # Environment settings
│
├── assets/                         # Images, icons
├── app.json                        # Expo configuration
├── package.json                    # Dependencies
├── tsconfig.json                   # TypeScript config
├── SETUP.md                        # Setup instructions
├── QUICKSTART.ts                   # Quick start guide
└── README.md                       # Project info
```

---

## 🎨 Customization Guide

### Change Theme Colors

**File**: `src/constants/theme.ts`

```typescript
export const colors = {
  primary: '#6366F1',        // ← Change primary color
  secondary: '#EC4899',      // ← Change secondary color
  error: '#EF4444',          // ← Change error color
  // ... more colors
};
```

### Change Splash Screen Logo

1. Replace image: `assets/icon.png`
2. Update `src/components/SplashScreen.tsx`:
   ```tsx
   <Image
     source={require('../../assets/icon.png')}  // ← Update path
     style={styles.logoImage}
     resizeMode="contain"
   />
   ```

### Change App Branding

**File**: `app.json`

```json
{
  "expo": {
    "name": "Your App Name",          // ← App name
    "slug": "your-app-slug",          // ← Unique slug
    "version": "1.0.0",               // ← Version
    "icon": "./assets/images/icon.png"  // ← App icon
  }
}
```

---

## 🚨 Common Issues & Solutions

### Issue: "Network error. Please check your connection."

**Causes**:
1. Backend not running
2. Wrong API URL
3. Firewall blocking

**Solution**:
```bash
# Check backend is running
curl http://localhost:3000/api/health

# Update API URL in src/config/env.ts
# For iOS Simulator: http://localhost:3000/api (not 127.0.0.1)
```

### Issue: "Cannot find module '@/src'"

**Cause**: TypeScript path alias not configured

**Solution**:
- Check `tsconfig.json` has:
  ```json
  {
    "compilerOptions": {
      "baseUrl": ".",
      "paths": {
        "@/*": ["./*"]
      }
    }
  }
  ```

### Issue: "TypeError: Cannot read property 'email' of undefined"

**Cause**: User object not returned from backend

**Solution**:
- Ensure login/signup returns user object:
  ```json
  {
    "token": "...",
    "user": {
      "id": "...",
      "email": "...",
      "firstName": "...",
      "lastName": "...",
      "type": "individual|organization"
    }
  }
  ```

### Issue: Token Not Persisting After Restart

**Cause**: User data not saved properly

**Solution**:
- Check `AuthContext.tsx` saves user data:
  ```typescript
  await SecureStore.setItemAsync('user_data', JSON.stringify(user));
  ```

---

## 📊 API Response Examples

### Successful Login

```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "user_12345",
    "email": "john@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "type": "individual",
    "createdAt": "2025-01-15T10:30:00Z"
  }
}
```

### Successful Sign Up

```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "user_67890",
    "email": "admin@acme.com",
    "firstName": "Company",
    "lastName": "Admin",
    "type": "organization",
    "organizationName": "Acme Corp",
    "createdAt": "2025-01-15T10:35:00Z"
  }
}
```

### Error Response

```json
{
  "message": "Invalid email or password",
  "code": "INVALID_CREDENTIALS"
}
```

---

## 🔄 Next Steps

After setup works:

1. **Add Home Screen Features**
   - User profile display
   - Profile picture
   - Edit profile option

2. **Add More Screens**
   - Settings screen
   - Notifications screen
   - Account management

3. **Implement More APIs**
   - Fetch user data
   - Update profile
   - Change password

4. **Add Advanced Features**
   - Push notifications
   - Offline support
   - Image upload
   - Search functionality

5. **Polish & Deploy**
   - Add app icon
   - Add splash screen
   - Build for production
   - Submit to App Store

---

## 📚 Documentation

- **Expo Docs**: https://docs.expo.dev/
- **React Native**: https://reactnative.dev/
- **React Navigation**: https://reactnavigation.org/
- **TypeScript**: https://www.typescriptlang.org/

---

## ✅ Checklist Before Going Live

- [ ] Backend API endpoints implemented and tested
- [ ] API URL configured in `src/config/env.ts`
- [ ] CORS headers set on backend
- [ ] All validation working correctly
- [ ] Error messages clear and helpful
- [ ] Token refresh implemented on backend
- [ ] HTTPS enabled on production backend
- [ ] App icon and splash screen customized
- [ ] App name and slug updated
- [ ] All screens tested on device
- [ ] Network latency tested (slow 3G)
- [ ] Error scenarios tested

---

## 🎉 You're All Set!

Your React Native app is ready to go. Just:

1. Update backend URL in `src/config/env.ts`
2. Run `npm run ios` (or `npm run android`)
3. Test the login and sign up flows
4. Add your custom features!

**Questions?** Check the comments in the source code - they're detailed and helpful!

---

**Happy coding! 🚀**
