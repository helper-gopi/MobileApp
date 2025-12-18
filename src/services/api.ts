/**
 * API Service
 * Handles all HTTP requests with interceptors for authentication
 * Integrates with LawGBT backend
 */

import axios, { AxiosInstance, AxiosError } from 'axios';
import * as SecureStore from 'expo-secure-store';
import { API_TIMEOUT, AUTH_ENDPOINTS, API_ERRORS } from '../constants/api';
import ENV from '../config/env';

class ApiService {
  private api: AxiosInstance;
  private isRefreshing = false;
  private failedQueue: Array<{
    resolve: (value?: any) => void;
    reject: (reason?: any) => void;
  }> = [];

  constructor() {
    this.api = axios.create({
      baseURL: ENV.baseURL,
      timeout: API_TIMEOUT,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    this.setupInterceptors();
  }

  private setupInterceptors = () => {
    // Request interceptor
    this.api.interceptors.request.use(
      async (config) => {
        const token = await this.getStoredToken();
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    // Response interceptor
    this.api.interceptors.response.use(
      (response) => response,
      async (error: AxiosError) => {
        const originalRequest: any = error.config;

        // Handle 401 Unauthorized
        if (error.response?.status === 401 && !originalRequest._retry) {
          if (this.isRefreshing) {
            return new Promise((resolve, reject) => {
              this.failedQueue.push({ resolve, reject });
            })
              .then((token) => {
                originalRequest.headers.Authorization = `Bearer ${token}`;
                return this.api(originalRequest);
              })
              .catch((err) => {
                return Promise.reject(err);
              });
          }

          this.isRefreshing = true;
          originalRequest._retry = true;

          try {
            const newToken = await this.refreshToken();
            this.isRefreshing = false;
            this.processQueue(newToken);
            originalRequest.headers.Authorization = `Bearer ${newToken}`;
            return this.api(originalRequest);
          } catch (err) {
            this.isRefreshing = false;
            this.processQueue(null, err);
            // Clear stored data and redirect to login
            await this.logout();
            return Promise.reject(err);
          }
        }

        return Promise.reject(error);
      }
    );
  };

  private processQueue = (token: string | null, error?: any) => {
    this.failedQueue.forEach((prom) => {
      if (error) {
        prom.reject(error);
      } else {
        prom.resolve(token);
      }
    });

    this.failedQueue = [];
  };

  // Auth APIs
  login = async (email: string, password: string) => {
    try {
      const response = await this.api.post(AUTH_ENDPOINTS.LOGIN, {
        email,
        password,
      });

      const { accessToken, refreshToken, sessionId, user } = response.data;

      // Store tokens
      await this.saveToken(accessToken);
      await this.saveRefreshToken(refreshToken);
      await this.saveSessionId(sessionId);

      return { accessToken, refreshToken, sessionId, user };
    } catch (error) {
      throw this.handleError(error);
    }
  };

  signup = async (
    email: string,
    password: string,
    firstName: string,
    lastName: string,
    phone: string,
    phoneCountry: string,
    planType: 'individual' | 'organization',
    organizationName?: string,
    organizationDetails?: {
      address?: string;
      city?: string;
      state?: string;
      zip?: string;
    },
    inviteToken?: string
  ) => {
    try {
      const payload: any = {
        email,
        phone,
        phoneCountry,
        password,
        firstName,
        lastName,
        planType,
        profile: {},
      };

      // Add organization details if organization signup
      if (planType === 'organization' && organizationName) {
        payload.organization = {
          name: organizationName,
          details: organizationDetails || {},
        };
      }

      // Add invite token if signing up with invitation
      if (inviteToken) {
        payload.inviteToken = inviteToken;
      }

      const response = await this.api.post(AUTH_ENDPOINTS.SIGNUP, payload);
      const { accessToken, refreshToken, sessionId, user } = response.data;

      // Store tokens
      await this.saveToken(accessToken);
      await this.saveRefreshToken(refreshToken);
      await this.saveSessionId(sessionId);

      return { accessToken, refreshToken, sessionId, user };
    } catch (error) {
      throw this.handleError(error);
    }
  };

  refreshToken = async (): Promise<string> => {
    try {
      const refreshToken = await this.getStoredRefreshToken();
      if (!refreshToken) {
        throw new Error('No refresh token available');
      }

      const response = await this.api.post(AUTH_ENDPOINTS.REFRESH_TOKEN, {
        refreshToken,
      });

      const { accessToken, refreshToken: newRefreshToken } = response.data;

      await this.saveToken(accessToken);
      await this.saveRefreshToken(newRefreshToken);

      return accessToken;
    } catch (error) {
      throw this.handleError(error);
    }
  };

  getSession = async () => {
    try {
      const response = await this.api.get(AUTH_ENDPOINTS.SESSION);
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  };

  getProfile = async () => {
    try {
      const response = await this.api.get(AUTH_ENDPOINTS.ME);
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  };

  logout = async () => {
    try {
      await this.api.post(AUTH_ENDPOINTS.LOGOUT);
    } catch (error) {
      console.warn('Logout error:', error);
    } finally {
      await this.clearAllTokens();
    }
  };

  revokeRefreshToken = async (refreshToken: string) => {
    try {
      await this.api.post(AUTH_ENDPOINTS.REVOKE_TOKEN, { refreshToken });
    } catch (error) {
      console.warn('Token revoke error:', error);
    }
  };

  // Token management
  private saveToken = async (token: string) => {
    try {
      if (token) {
        await SecureStore.setItemAsync('accessToken', String(token));
      }
    } catch (error) {
      console.error('Error saving access token:', error);
    }
  };

  private saveRefreshToken = async (token: string) => {
    try {
      if (token) {
        await SecureStore.setItemAsync('refreshToken', String(token));
      }
    } catch (error) {
      console.error('Error saving refresh token:', error);
    }
  };

  private saveSessionId = async (sessionId: string) => {
    try {
      if (sessionId) {
        await SecureStore.setItemAsync('sessionId', String(sessionId));
      }
    } catch (error) {
      console.error('Error saving session ID:', error);
    }
  };

  private getStoredToken = async (): Promise<string | null> => {
    try {
      const token = await SecureStore.getItemAsync('accessToken');
      return token;
    } catch (error) {
      console.error('Error retrieving access token:', error);
      return null;
    }
  };

  private getStoredRefreshToken = async (): Promise<string | null> => {
    try {
      const token = await SecureStore.getItemAsync('refreshToken');
      return token;
    } catch (error) {
      console.error('Error retrieving refresh token:', error);
      return null;
    }
  };

  private getStoredSessionId = async (): Promise<string | null> => {
    try {
      const sessionId = await SecureStore.getItemAsync('sessionId');
      return sessionId;
    } catch (error) {
      console.error('Error retrieving session ID:', error);
      return null;
    }
  };

  private clearAllTokens = async () => {
    try {
      await SecureStore.deleteItemAsync('accessToken');
      await SecureStore.deleteItemAsync('refreshToken');
      await SecureStore.deleteItemAsync('sessionId');
      await SecureStore.deleteItemAsync('user_data');
    } catch (error) {
      console.error('Error clearing tokens:', error);
    }
  };

  getToken = async (): Promise<string | null> => {
    return this.getStoredToken();
  };

  // Error handling
  private handleError = (error: any): Error => {
    if (axios.isAxiosError(error)) {
      if (!error.response) {
        // Network error
        return new Error(API_ERRORS.NETWORK_ERROR);
      }

      const status = error.response.status;
      const data: any = error.response.data;

      if (status === 400) {
        return new Error(data.message || API_ERRORS.INVALID_INPUT);
      } else if (status === 401) {
        return new Error(API_ERRORS.UNAUTHORIZED);
      } else if (status === 409) {
        return new Error(data.message || API_ERRORS.USER_EXISTS);
      } else if (status === 500) {
        return new Error(API_ERRORS.SERVER_ERROR);
      }

      return new Error(data.message || API_ERRORS.SERVER_ERROR);
    }

    if (error.message === 'Network Error') {
      return new Error(API_ERRORS.NETWORK_ERROR);
    }

    return new Error(error.message || API_ERRORS.SERVER_ERROR);
  };
}

export default new ApiService();
