import 'react-native-gesture-handler';
import React from 'react';
import { Platform } from 'react-native';
import { enableScreens } from 'react-native-screens';
import { NavigationContainer } from '@react-navigation/native';

if (Platform.OS === 'web') {
  enableScreens(false);
}

import { createStackNavigator } from '@react-navigation/stack';
import HomeScreen from './screens/HomeScreen';
import Exercise1 from './screens/Exercise1';
import Exercise2 from './screens/Exercise2';
import Exercise3 from './screens/Exercise3';
import Exercise4 from './screens/Exercise4';
import Exercise5 from './screens/Exercise5';
import Exercise6 from './screens/Exercise6';
import Exercise7 from './screens/Exercise7';
import Exercise8 from './screens/Exercise8';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'React Native Exercises' }} />
        <Stack.Screen name="Exercise1" component={Exercise1} options={{ title: 'Exercise 1: Student List' }} />
        <Stack.Screen name="Exercise2" component={Exercise2} options={{ title: 'Exercise 2: Login' }} />
        <Stack.Screen name="Exercise3" component={Exercise3} options={{ title: 'Exercise 3: Timer' }} />
        <Stack.Screen name="Exercise4" component={Exercise4} options={{ title: 'Exercise 4: To-Do' }} />
        <Stack.Screen name="Exercise5" component={Exercise5} options={{ title: 'Exercise 5: Gallery' }} />
        <Stack.Screen name="Exercise6" component={Exercise6} options={{ title: 'Exercise 6: Weather' }} />
        <Stack.Screen name="Exercise7" component={Exercise7} options={{ title: 'Exercise 7: Tabs' }} />
        <Stack.Screen name="Exercise8" component={Exercise8} options={{ title: 'Exercise 8: Articles' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
