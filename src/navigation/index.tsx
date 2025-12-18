/**
 * Root Navigation - Handles switching between auth and app stacks
 */

import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { AuthStack } from './AuthStack';
import { AppStack } from './AppStack';
import { SplashScreen } from '../components';

export const RootNavigator: React.FC = () => {
  const { isLoading, user } = useAuth();
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    if (!isLoading && showSplash) {
      // Keep splash visible for a minimum time
      const timer = setTimeout(() => setShowSplash(false), 500);
      return () => clearTimeout(timer);
    }
  }, [isLoading, showSplash]);

  if (showSplash || isLoading) {
    return <SplashScreen />;
  }

  return (
    <>
      {user ? <AppStack /> : <AuthStack />}
    </>
  );
};
