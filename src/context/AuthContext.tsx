/**
 * Authentication Context
 * Manages auth state globally
 */

import React, { createContext, useContext, useReducer, useCallback, useEffect } from 'react';
import apiService from '../services/api';
import * as SecureStore from 'expo-secure-store';

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  phoneCountry?: string;
  planType: 'individual' | 'organization';
  organization?: {
    id: string;
    name: string;
    details?: {
      address?: string;
      city?: string;
      state?: string;
      zip?: string;
    };
  };
  createdAt?: string;
  [key: string]: any;
}

export interface AuthState {
  isLoading: boolean;
  isSignout: boolean;
  user: User | null;
  accessToken: string | null;
  refreshToken: string | null;
  sessionId: string | null;
  error: string | null;
}

export interface AuthContextType extends AuthState {
  login: (email: string, password: string) => Promise<void>;
  signup: (
    email: string,
    password: string,
    firstName: string,
    lastName: string,
    phone: string,
    phoneCountry: string,
    planType: 'individual' | 'organization',
    organizationName?: string,
    organizationDetails?: { address?: string; city?: string; state?: string; zip?: string },
    inviteToken?: string
  ) => Promise<void>;
  logout: () => Promise<void>;
  clearError: () => void;
  restoreToken: () => Promise<void>;
}

type AuthAction =
  | { type: 'RESTORE_TOKEN'; payload: { accessToken: string; refreshToken: string; sessionId: string; user: User } }
  | { type: 'SIGN_IN'; payload: { accessToken: string; refreshToken: string; sessionId: string; user: User } }
  | { type: 'SIGN_UP'; payload: { accessToken: string; refreshToken: string; sessionId: string; user: User } }
  | { type: 'SIGN_OUT' }
  | { type: 'SET_ERROR'; payload: string }
  | { type: 'CLEAR_ERROR' }
  | { type: 'SET_LOADING'; payload: boolean };

const initialState: AuthState = {
  isLoading: true,
  isSignout: false,
  user: null,
  accessToken: null,
  refreshToken: null,
  sessionId: null,
  error: null,
};

const authReducer = (state: AuthState, action: AuthAction): AuthState => {
  switch (action.type) {
    case 'RESTORE_TOKEN':
      return {
        ...state,
        isLoading: false,
        accessToken: action.payload.accessToken,
        refreshToken: action.payload.refreshToken,
        sessionId: action.payload.sessionId,
        user: action.payload.user,
      };
    case 'SIGN_IN':
    case 'SIGN_UP':
      return {
        ...state,
        isLoading: false,
        isSignout: false,
        accessToken: action.payload.accessToken,
        refreshToken: action.payload.refreshToken,
        sessionId: action.payload.sessionId,
        user: action.payload.user,
        error: null,
      };
    case 'SIGN_OUT':
      return {
        ...state,
        isLoading: false,
        isSignout: true,
        accessToken: null,
        refreshToken: null,
        sessionId: null,
        user: null,
        error: null,
      };
    case 'SET_ERROR':
      return {
        ...state,
        isLoading: false,
        error: action.payload,
      };
    case 'CLEAR_ERROR':
      return {
        ...state,
        error: null,
      };
    case 'SET_LOADING':
      return {
        ...state,
        isLoading: action.payload,
      };
    default:
      return state;
  }
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  // Restore token on app launch
  const restoreToken = useCallback(async () => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      const accessToken = await SecureStore.getItemAsync('accessToken');
      const refreshToken = await SecureStore.getItemAsync('refreshToken');
      const sessionId = await SecureStore.getItemAsync('sessionId');
      
      if (accessToken && refreshToken && sessionId) {
        // Here you could validate the token with your backend
        // For now, we'll assume it's valid
        const userData = await SecureStore.getItemAsync('user_data');
        if (userData) {
          const user = JSON.parse(userData);
          dispatch({ type: 'RESTORE_TOKEN', payload: { accessToken, refreshToken, sessionId, user } });
        } else {
          await SecureStore.deleteItemAsync('accessToken');
          await SecureStore.deleteItemAsync('refreshToken');
          await SecureStore.deleteItemAsync('sessionId');
          dispatch({ type: 'SIGN_OUT' });
        }
      } else {
        dispatch({ type: 'SIGN_OUT' });
      }
    } catch (error) {
      console.error('Error restoring token:', error);
      dispatch({ type: 'SIGN_OUT' });
    }
  }, []);

  // Login
  const login = useCallback(async (email: string, password: string) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      const { accessToken, refreshToken, sessionId, user } = await apiService.login(email, password);
      await SecureStore.setItemAsync('user_data', JSON.stringify(user));
      dispatch({ type: 'SIGN_IN', payload: { accessToken, refreshToken, sessionId, user } });
    } catch (error: any) {
      const errorMessage = error.message || 'Login failed. Please try again.';
      dispatch({ type: 'SET_ERROR', payload: errorMessage });
      throw error;
    }
  }, []);

  // Signup
  const signup = useCallback(
    async (
      email: string,
      password: string,
      firstName: string,
      lastName: string,
      phone: string,
      phoneCountry: string,
      planType: 'individual' | 'organization',
      organizationName?: string,
      organizationDetails?: { address?: string; city?: string; state?: string; zip?: string },
      inviteToken?: string
    ) => {
      try {
        dispatch({ type: 'SET_LOADING', payload: true });
        const { accessToken, refreshToken, sessionId, user } = await apiService.signup(
          email,
          password,
          firstName,
          lastName,
          phone,
          phoneCountry,
          planType,
          organizationName,
          organizationDetails,
          inviteToken
        );
        await SecureStore.setItemAsync('user_data', JSON.stringify(user));
        dispatch({ type: 'SIGN_UP', payload: { accessToken, refreshToken, sessionId, user } });
      } catch (error: any) {
        const errorMessage = error.message || 'Signup failed. Please try again.';
        dispatch({ type: 'SET_ERROR', payload: errorMessage });
        throw error;
      }
    },
    []
  );

  // Logout
  const logout = useCallback(async () => {
    try {
      await apiService.logout();
      await SecureStore.deleteItemAsync('user_data');
      dispatch({ type: 'SIGN_OUT' });
    } catch (error) {
      console.error('Logout error:', error);
      dispatch({ type: 'SIGN_OUT' });
    }
  }, []);

  // Clear error
  const clearError = useCallback(() => {
    dispatch({ type: 'CLEAR_ERROR' });
  }, []);

  // Restore token on mount
  useEffect(() => {
    const timer = setTimeout(restoreToken, 500); // Splash screen delay
    return () => clearTimeout(timer);
  }, [restoreToken]);

  const value: AuthContextType = {
    ...state,
    login,
    signup,
    logout,
    clearError,
    restoreToken,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
