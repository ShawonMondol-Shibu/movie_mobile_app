import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { Tabs } from 'expo-router';
import React from 'react';

type TabScreen = {
    name: string;
    title: string;
    icon: keyof typeof MaterialCommunityIcons.glyphMap;
}

const _layout = () => {
    const tabsScreen: TabScreen[] = [
        {name: "index", title: "Home", icon: "home"},
        {name: "Search", title: "Search", icon: "magnify"},
        {name: "Saved", title: "Saved", icon: "bookmark"},
        {name: "Profile", title: "Profile", icon: "account"},
    ]
  return (
    <Tabs screenOptions={{
      tabBarActiveTintColor: '#3b82f6',
      tabBarInactiveTintColor: '#9ca3af',
      tabBarStyle: {
        backgroundColor: '#000000ff',
        borderTopColor: '#1f2937',
        height: 70,
        width:'95%',
        margin:"auto",
        paddingTop: 10,
        bottom: 10,
        borderRadius: 100,
      },
    }}>
        {
          tabsScreen.map((screen) => (
              <Tabs.Screen key={screen.name} name={screen.name} options={{
                title: screen.title,
                headerShown: false,
                tabBarIcon: ({ color }) => (
                  <MaterialCommunityIcons name={screen.icon} size={24} color={color} />
                ),
              }} />
          ))
        }
    </Tabs>
  )
}

export default _layout
