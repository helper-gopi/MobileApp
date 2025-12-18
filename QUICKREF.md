# 🚀 React Native App - Quick Reference

## Environment Status ✅
```
Node:   v20.19.4
npm:    10.8.2
Status: All dependencies installed ✓ Zero vulnerabilities
```

## Start Development
```bash
cd /Users/nithinraj/Desktop/code/MobileApp
npm run ios          # iOS Simulator
npm run android      # Android Emulator
npm run web          # Web Browser
npm start            # Manual mode (press 'i' for iOS, 'a' for Android)
```

## Project Location
```
📁 /Users/nithinraj/Desktop/code/MobileApp
```

## Key Files to Update

### 1. Backend API URL
📄 `src/config/env.ts`
```typescript
baseURL: 'http://localhost:3000/api',  // ← UPDATE THIS
```

### 2. Customize Theme
📄 `src/constants/theme.ts`
- Colors, spacing, typography

### 3. Update App Info
📄 `app.json`
- App name, version, icons

## App Flow

```
Splash (2s) → Login/SignUp Flow → Home Screen
```

## Testing Checklist

- [ ] Backend running and accessible
- [ ] API URL updated in env.ts
- [ ] Can see login screen after splash
- [ ] Login endpoint works
- [ ] SignUp endpoint works
- [ ] Tokens stored securely
- [ ] Logout clears tokens

## Screen Components

| Screen | Path | Purpose |
|--------|------|---------|
| **Login** | `src/screens/LoginScreen.tsx` | Email/password login |
| **SignUp Type** | `src/screens/SignUpTypeScreen.tsx` | Choose individual/org |
| **SignUp Form** | `src/screens/SignUpFormScreen.tsx` | Create account |
| **Home** | `src/screens/HomeScreen.tsx` | Authenticated home |

## API Requirements

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/auth/login` | POST | User login |
| `/auth/signup` | POST | Create account |
| `/auth/refresh` | POST | Refresh token |
| `/auth/logout` | POST | User logout |

## Reusable Components

```tsx
// Button
<Button 
  title="Click Me" 
  onPress={() => {}} 
  variant="primary"
  loading={false}
/>

// Text Input
<TextInputField
  label="Email"
  placeholder="user@email.com"
  value={email}
  onChangeText={setEmail}
  error={emailError}
  touched={touched}
/>

// Splash Screen
<SplashScreen duration={2000} onFinish={onDone} />
```

## Navigation

```
AuthStack (before login)
├── Login
├── SignUpType
└── SignUpForm

AppStack (after login)
└── Home
```

## Documentation

📚 Read these for more details:
- `SETUP.md` - Setup instructions
- `COMPLETE_GUIDE.md` - Full API requirements & examples
- `STATUS.md` - Project status overview

## Common Commands

```bash
# Clear cache and reinstall
npm cache clean --force && npm install

# Check dependencies
npm list

# Update specific package
npm install package-name@latest

# Run tests (when added)
npm test

# Build for production
eas build --platform ios --profile production
```

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Metro error | `npm cache clean --force && npm run ios` |
| Network error | Check backend URL in `src/config/env.ts` |
| "Module not found" | Check import paths, rebuild bundle |
| Token not persisting | Verify `SecureStore` permissions |

## Security Checklist

- ✅ Tokens stored in Secure Store (encrypted)
- ✅ HTTPS enforced in production
- ✅ Password strength validation
- ✅ Input sanitization
- ✅ Automatic token refresh
- ✅ Secure logout

## File Locations

```
🔐 Authentication
├── src/context/AuthContext.tsx     (State management)
├── src/services/api.ts             (API client & interceptors)
└── src/constants/api.ts            (Endpoints & errors)

🎨 UI
├── src/components/Button.tsx
├── src/components/TextInputField.tsx
└── src/components/SplashScreen.tsx

📱 Screens
├── src/screens/LoginScreen.tsx
├── src/screens/SignUpTypeScreen.tsx
├── src/screens/SignUpFormScreen.tsx
└── src/screens/HomeScreen.tsx

🗺️ Navigation
├── src/navigation/AuthStack.tsx
├── src/navigation/AppStack.tsx
└── src/navigation/index.tsx

⚙️ Configuration
├── src/config/env.ts               (Backend URL)
├── src/constants/theme.ts          (Colors & spacing)
└── src/utils/validation.ts         (Form validation)
```

## Next Features to Add

1. User profile screen
2. Settings screen
3. Notifications
4. Image upload
5. Search functionality
6. Push notifications
7. Offline support
8. Analytics

---

**Last Updated**: December 18, 2025
**Status**: ✅ Ready for Development
