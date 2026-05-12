import React from 'react';
import { View, Text, StyleSheet, StatusBar } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { Ionicons } from '@expo/vector-icons';

// Apni screens import karein (Jo abhi hum banayenge)
import ChatsScreen from './src/screens/ChatsScreen';
import StatusScreen from './src/screens/StatusScreen';
import CallsScreen from './src/screens/CallsScreen';

const Tab = createMaterialTopTabNavigator();

export default function App() {
  return (
    <View style={styles.mainContainer}>
      <StatusBar backgroundColor="#054D44" barStyle="light-content" />
      
      {/* WhatsApp Custom Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>WhatsApp</Text>
        <View style={styles.headerIcons}>
          <Ionicons name="camera-outline" size={24} color="#fff" style={styles.icon} />
          <Ionicons name="search-outline" size={24} color="#fff" style={styles.icon} />
          <Ionicons name="ellipsis-vertical" size={24} color="#fff" />
        </View>
      </View>

      {/* Tabs Navigation */}
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={{
            tabBarActiveTintColor: '#fff',
            tabBarInactiveTintColor: '#b3d9d2',
            tabBarIndicatorStyle: { backgroundColor: '#fff', height: 3 },
            tabBarStyle: { backgroundColor: '#075E54' },
            tabBarLabelStyle: { fontWeight: 'bold' },
          }}
        >
          <Tab.Screen name="Chats" component={ChatsScreen} />
          <Tab.Screen name="Status" component={StatusScreen} />
          <Tab.Screen name="Calls" component={CallsScreen} />
        </Tab.Navigator>
      </NavigationContainer>
    </View>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    backgroundColor: '#075E54', // WhatsApp Green
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingTop: 45, 
    paddingBottom: 15,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
  },
  headerIcons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    marginRight: 20,
  },
});