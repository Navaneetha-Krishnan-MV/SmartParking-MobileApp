import React from 'react';
import { ActivityIndicator, View } from 'react-native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../hooks/AuthContext';

// Import Screens
import LoginScreen from '../../app/(tabs)/LoginScreen';
import SignupScreen from '../../app/(tabs)/SignupScreen';
import FindParkingScreen from '../../app/(tabs)/FindParkingScreen';
import BookingScreen from '../../app/(tabs)/BookingScreen';
import MyBookingScreen from '../../app/(tabs)/MyBookingScreen';
import ProfileScreen from '../../app/(tabs)/index';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

const AuthStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="Login" component={LoginScreen} />
    <Stack.Screen name="Signup" component={SignupScreen} />
  </Stack.Navigator>
);

const FindParkingStack = () => (
  <Stack.Navigator>
    <Stack.Screen 
      name="FindParkingMain" 
      component={FindParkingScreen} 
      options={{ headerShown: false }}
    />
    <Stack.Screen 
      name="Booking" 
      component={BookingScreen}
      options={{ 
        title: 'Book Slot',
        headerStyle: { backgroundColor: '#3B82F6' },
        headerTintColor: '#fff',
      }}
    />
  </Stack.Navigator>
);

const MainTabs = () => (
  <Tab.Navigator
    screenOptions={({ route }) => ({
      tabBarIcon: ({ focused, color, size }) => {
        let iconName: any;
        if (route.name === 'Find Parking') iconName = focused ? 'search' : 'search-outline';
        else if (route.name === 'Bookings') iconName = focused ? 'list' : 'list-outline';
        else if (route.name === 'Profile') iconName = focused ? 'person' : 'person-outline';
        return <Ionicons name={iconName} size={size} color={color} />;
      },
      tabBarActiveTintColor: '#3B82F6',
      tabBarInactiveTintColor: 'gray',
      headerShown: false,
    })}
  >
    <Tab.Screen name="Find Parking" component={FindParkingStack} />
    <Tab.Screen name="Bookings" component={MyBookingScreen} />
    <Tab.Screen name="Profile" component={ProfileScreen} />
  </Tab.Navigator>
);

const MainStack = () => (
  <Stack.Navigator>
    <Stack.Screen 
      name="MainTabs" 
      component={MainTabs} 
      options={{ headerShown: false }} 
    />
  </Stack.Navigator>
);

export default function AppNavigator() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#3B82F6" />
      </View>
    );
  }

  return user ? <MainStack /> : <AuthStack />;
}