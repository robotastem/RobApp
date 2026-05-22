import React, { useEffect } from 'react';
import "./global.css"
import { StatusBar, StyleSheet, Platform, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SignupScreen from './src/screen/SignupScreen';
import Homescreen from './src/screen/HomeScreen';
import SystemNavigationBar from 'react-native-system-navigation-bar'; // Import the package

const Stack = createNativeStackNavigator();

const App = () => {

  useEffect(() => {
    // Only apply this on Android (since system navigation bar customization is specific to Android)
    if (Platform.OS === 'android') {
      // Change the color of both status bar and navigation bar, setting the icon to light
      SystemNavigationBar.setNavigationColor('#d1d5db', 'dark', 'both');
      
      // Optionally, you can customize individual bars (status or navigation)
      // SystemNavigationBar.setNavigationColor('#d1d5db', 'light', 'status');  // For status bar only
      // SystemNavigationBar.setNavigationColor('#d1d5db', 'dark', 'navigation'); // For navigation bar only
    }
  }, []);

  return (
    <>
      <StatusBar
        barStyle="dark-content" // Dark content in the status bar for better visibility
        backgroundColor="#d1d5db" // Set status bar background color
      />
      <NavigationContainer>
        <Stack.Navigator
          screenOptions={{
            headerShown: false, // Hide header for all screens
          }}
          initialRouteName="Home" // Set initial screen to 'Home'
        >
          <Stack.Screen name="Home" component={Homescreen} />
          <Stack.Screen name="Signup" component={SignupScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </>
  );
};

export default App;

const styles = StyleSheet.create({
  // Your custom styles
});
