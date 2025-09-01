import { FontAwesome5, Ionicons, MaterialIcons } from "@expo/vector-icons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import React from "react";
import AnalyticsScreen from "../HomeScreens/AnalyticsScreen";
import ScannerScreen from "../HomeScreens/ScannerScreen";
import SettingsScreen from "../HomeScreens/SettingsScreen";
import SummaryScreen from "./SummaryScreen";

const Tab = createBottomTabNavigator();

export default function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: "#18181b",
          borderTopWidth: 0,
          height: 100,
          // borderTopLeftRadius: 10,
        },
        tabBarActiveTintColor: "#ffe066",
        tabBarInactiveTintColor: "#b4b4b4",
        tabBarLabelStyle: {
          fontWeight: "bold",
          fontSize: 11,
          paddingBottom: 5,
        },
      }}
    >
      <Tab.Screen
        name="Home"
        component={SummaryScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons name="home" color={color} size={23} />
          ),
        }}
      />
      <Tab.Screen
        name="Analytics"
        component={AnalyticsScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="analytics" color={color} size={23} />
          ),
        }}
      />
      <Tab.Screen
        name="Scanner"
        component={ScannerScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <FontAwesome5 name="camera" color={color} size={20} />
          ),
        }}
      />
      <Tab.Screen
        name="Settings"
        component={SettingsScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="settings-sharp" color={color} size={20} />
          ),
        }}
      />
      {/* <Tab.Screen
        name="Community"
        component={CommunityScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <FontAwesome5 name="users" color={color} size={19} />
          ),
        }}
      /> */}
    </Tab.Navigator>
  );
}
