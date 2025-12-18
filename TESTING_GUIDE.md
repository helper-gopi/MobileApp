# Testing Guide - LawGBT Mobile App Integration

## Prerequisites
- Node.js v20.19.4 installed and set as default
- npm packages installed (927 packages, 0 vulnerabilities)
- Xcode Command Line Tools installed
- iOS Simulator with iOS runtime installed

## Quick Start Testing

### Step 1: Verify Environment
```bash
cd /Users/nithinraj/Desktop/code/MobileApp

# Check Node version
node --version    # Should be v20.19.4

# Check npm version
npm --version     # Should be 9.x or higher

# Verify app compiles
npm run web       # Start Metro bundler
```

### Step 2: Test Without Simulator (Metro Bundler)
```bash
# Start the Metro bundler
npm start

# In another terminal, test the build
npm run web       # Opens web preview at localhost:19006
```

### Step 3: Unit Testing API Service

Create a test file `__tests__/api.test.ts`:

```typescript
import { apiService } from '../src/services/api';

describe('API Service', () => {
  // Test login
  test('login with valid credentials', async () => {
    const response = await apiService.login('user@example.com', 'password');
    expect(response.accessToken).toBeDefined();
    expect(response.refreshToken).toBeDefined();
    expect(response.sessionId).toBeDefined();
    expect(response.user).toBeDefined();
  });

  // Test signup individual
  test('signup as individual', async () => {
    const response = await apiService.signup(
      'newuser@example.com',
      'NewPassword123',
      'John',
      'Doe',
      '+1-555-000-0000',
      'US',
      'individual'
    );
    expect(response.accessToken).toBeDefined();
    expect(response.user.planType).toBe('individual');
  });

  // Test signup organization
  test('signup as organization', async () => {
    const response = await apiService.signup(
      'org@example.com',
      'OrgPassword123',
      'Jane',
      'Smith',
      '+1-555-000-1111',
      'US',
      'organization',
      'Acme Corp',
      { address: '123 Main St', city: 'Springfield', state: 'IL', zip: '62701' }
    );
    expect(response.accessToken).toBeDefined();
    expect(response.user.organization).toBeDefined();
    expect(response.user.planType).toBe('organization');
  });
});
```

Run tests:
```bash
npm test
```

### Step 4: Manual API Testing with Postman

#### Test 1: Login
```
POST https://backend-production-b417.up.railways.app/api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "YourPassword123"
}

Expected Response:
{
  "accessToken": "eyJ0eXAi...",
  "refreshToken": "eyJ0eXAi...",
  "sessionId": "sess_...",
  "user": {
    "id": "user_123",
    "email": "user@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "phone": "+1-555-000-0000",
    "phoneCountry": "US",
    "planType": "individual",
    "createdAt": "2024-01-01T00:00:00Z"
  }
}
```

#### Test 2: Individual Signup
```
POST https://backend-production-b417.up.railways.app/api/auth/signup
Content-Type: application/json

{
  "email": "newindividual@example.com",
  "password": "NewPassword123",
  "firstName": "Alice",
  "lastName": "Johnson",
  "phone": "+1-555-111-1111",
  "phoneCountry": "US",
  "planType": "individual",
  "profile": {}
}

Expected Response: (same as login response)
```

#### Test 3: Organization Signup
```
POST https://backend-production-b417.up.railways.app/api/auth/signup
Content-Type: application/json

{
  "email": "org@example.com",
  "password": "OrgPassword123",
  "firstName": "Bob",
  "lastName": "Wilson",
  "phone": "+1-555-222-2222",
  "phoneCountry": "US",
  "planType": "organization",
  "organization": {
    "name": "Wilson & Associates Law Firm",
    "details": {
      "address": "123 Legal Avenue",
      "city": "New York",
      "state": "NY",
      "zip": "10001"
    }
  },
  "profile": {}
}

Expected Response:
{
  "accessToken": "...",
  "refreshToken": "...",
  "sessionId": "...",
  "user": {
    "id": "user_124",
    "email": "org@example.com",
    "firstName": "Bob",
    "lastName": "Wilson",
    "phone": "+1-555-222-2222",
    "phoneCountry": "US",
    "planType": "organization",
    "organization": {
      "id": "org_123",
      "name": "Wilson & Associates Law Firm",
      "details": {
        "address": "123 Legal Avenue",
        "city": "New York",
        "state": "NY",
        "zip": "10001"
      }
    },
    "createdAt": "2024-01-02T00:00:00Z"
  }
}
```

#### Test 4: Refresh Token
```
POST https://backend-production-b417.up.railways.app/api/auth/refresh
Content-Type: application/json

{
  "refreshToken": "eyJ0eXAi..."
}

Expected Response:
{
  "accessToken": "eyJ0eXAi...",
  "refreshToken": "eyJ0eXAi...",
  "sessionId": "sess_..."
}
```

#### Test 5: Get Session
```
GET https://backend-production-b417.up.railways.app/api/auth/session
Authorization: Bearer {accessToken}

Expected Response:
{
  "sessionId": "sess_...",
  "user": { ... },
  "expiresAt": "2024-01-03T00:00:00Z"
}
```

### Step 5: Test App Build

```bash
# Build for iOS (generates .app bundle)
npm run build:ios

# Build for Android
npm run build:android
```

### Step 6: Full Integration Test Checklist

- [ ] App launches successfully
- [ ] Splash screen displays for 2-3 seconds
- [ ] Navigation to signup works
- [ ] Individual signup form displays all fields:
  - [ ] First Name
  - [ ] Last Name
  - [ ] Phone with country selector
  - [ ] Email
  - [ ] Password with strength indicator
  - [ ] Confirm Password
- [ ] Organization signup form displays additional fields:
  - [ ] Organization Name
  - [ ] Address (optional)
  - [ ] City (optional)
  - [ ] State (optional)
  - [ ] ZIP (optional)
- [ ] Form validation works:
  - [ ] Shows error on invalid phone
  - [ ] Shows error on email mismatch
  - [ ] Shows error on password mismatch
  - [ ] Password strength indicator updates
- [ ] Successfully submits individual signup
- [ ] Successfully submits organization signup
- [ ] Token persists after app close/reopen
- [ ] Login flow works with valid credentials
- [ ] Logout clears tokens
- [ ] Error messages display properly

## Troubleshooting

### Issue: "No iOS devices available"
```bash
# List available devices
xcrun simctl list devices

# Create a new device if needed
xcrun simctl create iPhone14 "iPhone 14"

# Boot the device
xcrun simctl boot iPhone14

# Try running again
npm run ios
```

### Issue: "Metro bundler won't start"
```bash
# Clear Metro cache
rm -rf node_modules/.cache

# Clear npm cache
npm cache clean --force

# Reinstall dependencies
npm install

# Try again
npm start
```

### Issue: "TypeScript errors after changes"
```bash
# Restart TypeScript server in your editor
# Command + Shift + P (or Ctrl + Shift + P)
# Type: "TypeScript: Restart TS Server"

# Or manually check
npm run type-check
```

### Issue: "Tokens not persisting"
- Check SecureStore is initialized properly
- Verify device has encryption support
- Check console for SecureStore errors

## Performance Testing

```typescript
// Add to AppIndex.tsx to measure startup time
const startTime = performance.now();

// ... app initialization code ...

const endTime = performance.now();
console.log(`App startup time: ${endTime - startTime}ms`);
```

Expected startup time: < 3 seconds

## Security Validation

- [ ] Tokens stored in SecureStore (encrypted)
- [ ] AccessToken sent in Authorization header
- [ ] RefreshToken not stored in AsyncStorage
- [ ] SessionId managed server-side
- [ ] No sensitive data in AsyncStorage
- [ ] HTTPS enforced for all API calls
- [ ] Certificate pinning considered (optional)

## API Error Response Testing

Test error handling with these scenarios:

### Invalid Credentials
```
POST /api/auth/login
{
  "email": "user@example.com",
  "password": "WrongPassword"
}

Expected: 401 Unauthorized
{
  "error": "Invalid credentials"
}
```

### Duplicate Email
```
POST /api/auth/signup
{
  "email": "existing@example.com",
  ...
}

Expected: 409 Conflict
{
  "error": "Email already registered"
}
```

### Missing Required Fields
```
POST /api/auth/signup
{
  "email": "new@example.com"
  // Missing password, firstName, etc.
}

Expected: 400 Bad Request
{
  "error": "Missing required fields: password, firstName, lastName"
}
```

### Expired Token
```
GET /api/auth/session
Authorization: Bearer {expiredAccessToken}

Expected: 401 Unauthorized
{
  "error": "Token expired"
}

App should automatically:
1. Catch 401 error
2. Call refresh endpoint with refreshToken
3. Get new accessToken
4. Retry original request
```

## Network Testing

Test app behavior with different network conditions:

```bash
# Simulate slow network (iOS Simulator)
# Xcode > Debug > Simulate Location > [Select location]
# Hardware > Network Link Conditioner

# Or use Network Link Conditioner app
# Download from: developer.apple.com
```

Test scenarios:
- [ ] Slow network (LTE) - Response delays expected
- [ ] 3G connection - Longer timeouts
- [ ] No network - Error message displays
- [ ] Network restored - App recovers gracefully
- [ ] Request timeout - Proper error handling

## Success Criteria

✅ All tests pass
✅ No TypeScript errors
✅ App launches < 3 seconds
✅ Signup completes < 5 seconds
✅ Login completes < 2 seconds
✅ Token refresh works automatically
✅ Session persists after app close/reopen
✅ Error messages user-friendly
✅ No console errors or warnings
✅ Network errors handled gracefully

---

**Ready for Testing!** 🚀
