/**
 * Environment Configuration
 * Update this with your backend API URL
 */

const API_CONFIG = {
  // Local development (iOS Simulator)
  DEVELOPMENT: {
    baseURL: 'https://api.indianvakalat.com',
    timeout: 30000,
  },
  // Staging
  STAGING: {
    baseURL: 'https://api.indianvakalat.com',
    timeout: 30000,
  },
  // Production
  PRODUCTION: {
    baseURL: 'https://api.indianvakalat.com',
    timeout: 30000,
  },
};

export const ENV = __DEV__ ? API_CONFIG.DEVELOPMENT : API_CONFIG.PRODUCTION;

export default ENV;
