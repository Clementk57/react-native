import 'react-native-gesture-handler';
import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import ObstaclesScreen from './screens/ObstaclesScreen';
import AddObstacleScreen from './screens/AddObstacleScreen';
import ContactsScreen from './screens/ContactsScreen';

const Stack = createNativeStackNavigator();
const Tabs = createBottomTabNavigator();

function TabsRoot() {
  return (
    <Tabs.Navigator
      screenOptions={({ route }) => ({
        headerTitleAlign: 'center',
        tabBarActiveTintColor: '#1f6feb',
        tabBarStyle: { paddingVertical: 6, height: 60 },
        tabBarIcon: ({ focused, size }) => {
          const name =
            route.name === 'Obstacles'
              ? (focused ? 'alert-circle' : 'alert-circle-outline')
              : (focused ? 'people' : 'people-outline');
          return <Ionicons name={name} size={size} />;
        },
      })}
    >
      <Tabs.Screen name="Obstacles" component={ObstaclesScreen} />
      <Tabs.Screen name="Contacts" component={ContactsScreen} />
    </Tabs.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="auto" />
      <Stack.Navigator>
        <Stack.Screen
          name="HomeTabs"
          component={TabsRoot}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="AddObstacle"
          component={AddObstacleScreen}
          options={{ title: 'Nouvel obstacle' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
