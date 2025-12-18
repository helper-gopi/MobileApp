/**
 * Authentication Navigation Stack
 */

import React from 'react';
import { createNativeStackNavigator, NativeStackScreenProps } from '@react-navigation/native-stack';
import { LoginScreen, SignUpTypeScreen, SignUpFormScreen } from '../screens';

export type AuthStackParamList = {
  Login: undefined;
  SignUpType: undefined;
  SignUpForm: { planType: 'individual' | 'organization' };
};

const Stack = createNativeStackNavigator<AuthStackParamList>();

export const AuthStack: React.FC = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="SignUpType" component={SignUpTypeScreen} />
      <Stack.Screen name="SignUpForm" component={SignUpFormScreen} />
    </Stack.Navigator>
  );
};
