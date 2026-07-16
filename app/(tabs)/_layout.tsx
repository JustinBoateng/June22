import { Tabs } from 'expo-router';
import React from 'react';
import {useNavigationState} from '@react-navigation/native';

import { HapticTab } from '@/components/haptic-tab';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

//const currentRoute = 
//const hideTabBarScreens = ['explore', 'index']; // Add the names of the screens where you want to hide the tab bar

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      initialRouteName='TestSite'
      screenOptions={{
        // /initialRouteName: 'TestSite',
        tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
        headerShown: true,
        tabBarButton: HapticTab,
        tabBarStyle: {
          backgroundColor: Colors[colorScheme ?? 'light'].background,
        },
      }}>
      <Tabs.Screen
        name="calendar"
        options={{
          title: 'Calendar',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="calendar" color={color} />,
        }}
      />
      <Tabs.Screen
        name="lobby"
        options={{
          title: 'Lobby',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="house.fill" color={color} />,
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: 'Settings',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="gear" color={color} />,
        }}
      />
      <Tabs.Screen
        name="TestSite"
        options={{
          title: 'TestSite',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="testtube.2" color={color} />,
        }}
      />
      <Tabs.Screen
        name="index"
        options={{
          href: null
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          href: null        
        }}
      />
      <Tabs.Screen
        name="PillarViewScreen"
        options={{
          href: null        
        }}
      />
    </Tabs>
  );
}
