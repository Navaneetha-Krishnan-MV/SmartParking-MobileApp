import React from 'react';
import { AuthProvider } from '../hooks/AuthContext';
import AppNavigator from '../components/navigation/AppNavigator';
import { StatusBar } from 'expo-status-bar';

export default function RootLayout() {
  return (
    <AuthProvider>
      <StatusBar style="auto" />
      <AppNavigator />
    </AuthProvider>
  );
}