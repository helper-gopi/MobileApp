# API Request/Response Examples - LawGBT Mobile App

## Base Configuration
```
Base URL: https://backend-production-b417.up.railways.app
Content-Type: application/json
Default Timeout: 30 seconds
```

---

## 1. Login Endpoint

### Request
```http
POST /api/auth/login HTTP/1.1
Host: backend-production-b417.up.railways.app
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "SecurePassword123"
}
```

### Success Response (200 OK)
```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "sessionId": "sess_1a2b3c4d5e6f7g8h9i0j",
  "user": {
    "id": "user_123456",
    "email": "john@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "phone": "+1-555-000-0000",
    "phoneCountry": "US",
    "planType": "individual",
    "createdAt": "2024-01-15T10:30:00Z"
  }
}
```

### Error Response (401 Unauthorized)
```json
{
  "error": "Invalid credentials",
  "statusCode": 401
}
```

---

## 2. Individual Signup Endpoint

### Request
```http
POST /api/auth/signup HTTP/1.1
Host: backend-production-b417.up.railways.app
Content-Type: application/json

{
  "email": "alice@example.com",
  "password": "NewPassword123",
  "firstName": "Alice",
  "lastName": "Johnson",
  "phone": "+1-555-111-1111",
  "phoneCountry": "US",
  "planType": "individual",
  "profile": {}
}
```

### Success Response (201 Created)
```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "sessionId": "sess_2b3c4d5e6f7g8h9i0j1k",
  "user": {
    "id": "user_654321",
    "email": "alice@example.com",
    "firstName": "Alice",
    "lastName": "Johnson",
    "phone": "+1-555-111-1111",
    "phoneCountry": "US",
    "planType": "individual",
    "createdAt": "2024-01-16T14:45:00Z"
  }
}
```

### Error Response (409 Conflict - Duplicate Email)
```json
{
  "error": "Email already registered",
  "statusCode": 409
}
```

---

## 3. Organization Signup Endpoint

### Request
```http
POST /api/auth/signup HTTP/1.1
Host: backend-production-b417.up.railways.app
Content-Type: application/json

{
  "email": "partner@lawfirm.com",
  "password": "LawFirmPass123",
  "firstName": "Robert",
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
```

### Success Response (201 Created)
```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "sessionId": "sess_3c4d5e6f7g8h9i0j1k2l",
  "user": {
    "id": "user_789456",
    "email": "partner@lawfirm.com",
    "firstName": "Robert",
    "lastName": "Wilson",
    "phone": "+1-555-222-2222",
    "phoneCountry": "US",
    "planType": "organization",
    "organization": {
      "id": "org_987654",
      "name": "Wilson & Associates Law Firm",
      "details": {
        "address": "123 Legal Avenue",
        "city": "New York",
        "state": "NY",
        "zip": "10001"
      }
    },
    "createdAt": "2024-01-16T15:20:00Z"
  }
}
```

---

## 4. Signup with Invite Token

### Request
```http
POST /api/auth/signup HTTP/1.1
Host: backend-production-b417.up.railways.app
Content-Type: application/json

{
  "email": "invited@lawfirm.com",
  "password": "InvitedPass123",
  "firstName": "Sarah",
  "lastName": "Parker",
  "phone": "+1-555-333-3333",
  "phoneCountry": "US",
  "planType": "organization",
  "organization": {
    "name": "Wilson & Associates Law Firm"
  },
  "inviteToken": "invite_xyz123abc456",
  "profile": {}
}
```

### Success Response (201 Created)
```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "sessionId": "sess_4d5e6f7g8h9i0j1k2l3m",
  "user": {
    "id": "user_112233",
    "email": "invited@lawfirm.com",
    "firstName": "Sarah",
    "lastName": "Parker",
    "phone": "+1-555-333-3333",
    "phoneCountry": "US",
    "planType": "organization",
    "organization": {
      "id": "org_987654",
      "name": "Wilson & Associates Law Firm"
    },
    "createdAt": "2024-01-16T16:00:00Z"
  }
}
```

---

## 5. Refresh Token Endpoint

### Request
```http
POST /api/auth/refresh HTTP/1.1
Host: backend-production-b417.up.railways.app
Content-Type: application/json

{
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### Success Response (200 OK)
```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "sessionId": "sess_5e6f7g8h9i0j1k2l3m4n"
}
```

### Error Response (401 Unauthorized - Expired/Invalid Token)
```json
{
  "error": "Invalid refresh token",
  "statusCode": 401
}
```

---

## 6. Get Session Endpoint

### Request
```http
GET /api/auth/session HTTP/1.1
Host: backend-production-b417.up.railways.app
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### Success Response (200 OK)
```json
{
  "sessionId": "sess_5e6f7g8h9i0j1k2l3m4n",
  "user": {
    "id": "user_123456",
    "email": "john@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "phone": "+1-555-000-0000",
    "phoneCountry": "US",
    "planType": "individual",
    "createdAt": "2024-01-15T10:30:00Z"
  },
  "expiresAt": "2024-01-17T10:30:00Z"
}
```

### Error Response (401 Unauthorized)
```json
{
  "error": "Unauthorized: Invalid or expired token",
  "statusCode": 401
}
```

---

## 7. Get User Profile Endpoint

### Request
```http
GET /api/auth/me HTTP/1.1
Host: backend-production-b417.up.railways.app
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### Success Response (200 OK)
```json
{
  "id": "user_123456",
  "email": "john@example.com",
  "firstName": "John",
  "lastName": "Doe",
  "phone": "+1-555-000-0000",
  "phoneCountry": "US",
  "planType": "individual",
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-16T08:15:00Z"
}
```

---

## 8. Logout Endpoint

### Request
```http
POST /api/auth/logout HTTP/1.1
Host: backend-production-b417.up.railways.app
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json

{}
```

### Success Response (200 OK)
```json
{
  "message": "Logged out successfully"
}
```

---

## 9. Revoke Token Endpoint

### Request
```http
POST /api/auth/token/revoke HTTP/1.1
Host: backend-production-b417.up.railways.app
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json

{
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### Success Response (200 OK)
```json
{
  "message": "Token revoked successfully"
}
```

---

## 10. Health Check Endpoint

### Request
```http
GET /api/health HTTP/1.1
Host: backend-production-b417.up.railways.app
```

### Success Response (200 OK)
```json
{
  "status": "ok",
  "timestamp": "2024-01-16T17:30:00Z"
}
```

---

## Common Error Responses

### 400 Bad Request - Missing Fields
```json
{
  "error": "Validation failed",
  "details": [
    {
      "field": "email",
      "message": "Email is required"
    },
    {
      "field": "password",
      "message": "Password must be at least 8 characters"
    }
  ],
  "statusCode": 400
}
```

### 400 Bad Request - Invalid Phone Format
```json
{
  "error": "Validation failed",
  "details": [
    {
      "field": "phone",
      "message": "Invalid phone number format"
    }
  ],
  "statusCode": 400
}
```

### 409 Conflict - Duplicate Email
```json
{
  "error": "Email already exists",
  "statusCode": 409
}
```

### 500 Internal Server Error
```json
{
  "error": "Internal server error",
  "statusCode": 500
}
```

---

## Curl Command Examples

### Login
```bash
curl -X POST https://backend-production-b417.up.railways.app/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "SecurePassword123"
  }'
```

### Individual Signup
```bash
curl -X POST https://backend-production-b417.up.railways.app/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "email": "alice@example.com",
    "password": "NewPassword123",
    "firstName": "Alice",
    "lastName": "Johnson",
    "phone": "+1-555-111-1111",
    "phoneCountry": "US",
    "planType": "individual",
    "profile": {}
  }'
```

### Organization Signup
```bash
curl -X POST https://backend-production-b417.up.railways.app/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "email": "partner@lawfirm.com",
    "password": "LawFirmPass123",
    "firstName": "Robert",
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
  }'
```

### Refresh Token
```bash
curl -X POST https://backend-production-b417.up.railways.app/api/auth/refresh \
  -H "Content-Type: application/json" \
  -d '{
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }'
```

### Get Session
```bash
curl -X GET https://backend-production-b417.up.railways.app/api/auth/session \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

### Get Profile
```bash
curl -X GET https://backend-production-b417.up.railways.app/api/auth/me \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

### Logout
```bash
curl -X POST https://backend-production-b417.up.railways.app/api/auth/logout \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." \
  -H "Content-Type: application/json" \
  -d '{}'
```

### Health Check
```bash
curl -X GET https://backend-production-b417.up.railways.app/api/health
```

---

## Postman Collection Format

### Import as Raw JSON
```json
{
  "info": {
    "name": "LawGBT API",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  "item": [
    {
      "name": "Auth",
      "item": [
        {
          "name": "Login",
          "request": {
            "method": "POST",
            "url": "{{baseUrl}}/api/auth/login",
            "body": {
              "mode": "raw",
              "raw": "{\"email\": \"user@example.com\", \"password\": \"password\"}"
            }
          }
        }
      ]
    }
  ],
  "variable": [
    {
      "key": "baseUrl",
      "value": "https://backend-production-b417.up.railways.app"
    }
  ]
}
```

---

## Response Headers

All successful responses include:
```
HTTP/1.1 200 OK
Content-Type: application/json
Content-Length: [varies]
Date: [timestamp]
Server: [backend-server]
```

All error responses include:
```
HTTP/1.1 [status-code]
Content-Type: application/json
X-Request-ID: [unique-id]
```

---

## Token Format

### Access Token (JWT)
```
Header: {
  "alg": "HS256",
  "typ": "JWT"
}
Payload: {
  "sub": "user_123456",
  "email": "user@example.com",
  "iat": 1705424400,
  "exp": 1705428000
}
```

### Refresh Token
- Longer expiration (typically 30 days)
- Stored only on server and secure storage
- Used only for /api/auth/refresh endpoint

---

**Notes**:
- All timestamps are in ISO 8601 format (UTC)
- All phone numbers should include country code (+1 for US)
- Organization details are optional during signup
- AccessToken expires typically in 1 hour
- RefreshToken expires typically in 30 days
- Always include Authorization header for authenticated endpoints
- Implement exponential backoff for rate limiting (if applicable)
