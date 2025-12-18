/**
 * API Configuration Constants
 * LawGBT Backend - Law Firm Management Platform
 */

// These are set in env.ts
export const API_TIMEOUT = 30000; // 30 seconds

// Endpoints (relative paths)
export const AUTH_ENDPOINTS = {
  LOGIN: '/api/auth/login',
  SIGNUP: '/api/auth/signup',
  REFRESH_TOKEN: '/api/auth/refresh',
  LOGOUT: '/api/auth/logout',
  SESSION: '/api/auth/session',
  ME: '/api/auth/me',
  REVOKE_TOKEN: '/api/auth/token/revoke',
  HEALTH: '/api/health',
};

// Error messages
export const API_ERRORS = {
  NETWORK_ERROR: 'Network error. Please check your connection.',
  TIMEOUT: 'Request timeout. Please try again.',
  INVALID_CREDENTIALS: 'Invalid email or password.',
  USER_EXISTS: 'User with this email already exists.',
  INVALID_INPUT: 'Please check your input and try again.',
  SERVER_ERROR: 'Server error. Please try again later.',
  UNAUTHORIZED: 'Unauthorized. Please log in again.',
};
