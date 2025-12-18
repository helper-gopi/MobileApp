/**
 * Quick Start Guide - First Time Setup
 */

// 1. UPDATE YOUR BACKEND URL
// ============================
// File: src/config/env.ts
// 
// For local development with iOS Simulator:
// baseURL: 'http://localhost:3000/api'
//
// For remote server:
// baseURL: 'https://your-backend-domain.com/api'

// 2. RUN THE APP
// ==============
// npm run ios          # iOS Simulator
// npm run android      # Android Emulator
// npm run web          # Web browser

// 3. TEST LOGIN FLOW
// ==================
// Email: test@example.com
// Password: Test@123456
//
// Expected Response from Backend:
// {
//   "token": "jwt_token_here",
//   "user": {
//     "id": "user-id",
//     "email": "test@example.com",
//     "firstName": "Test",
//     "lastName": "User",
//     "type": "individual",
//     "createdAt": "2025-01-01T00:00:00Z"
//   }
// }

// 4. TEST SIGN UP FLOW
// ====================
// Individual Account:
// - First Name: John
// - Last Name: Doe
// - Email: john@example.com
// - Password: StrongPass@123 (shows strength)
// - Confirm Password: StrongPass@123
//
// Organization Account:
// - First Name: Company
// - Last Name: Admin
// - Email: admin@company.com
// - Organization Name: Your Company
// - Password: StrongPass@123
// - Confirm Password: StrongPass@123
//
// Expected Response Same as Login

// 5. VERIFY TOKEN STORAGE
// =======================
// Tokens are stored in Secure Store (not visible in localStorage)
// Refresh token automatically on 401 responses
// Clear token on logout

// 6. NEXT STEPS
// =============
// 1. Add home screen content
// 2. Add user profile screen
// 3. Add settings screen
// 4. Implement API calls for app features
// 5. Add push notifications
// 6. Add offline support

export {};
