import { StatusBar } from "expo-status-bar";
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  Image,
  Button,
  TouchableOpacity,
} from "react-native";

import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";

import HomeScreen from "./screens/HomeScreen";
import MatchScreen from "./screens/MatchScreen";
import MatchsimulatorScreen from "./screens/MatchsimulatorScreen";

// ─── Home Stack ─────────────────────────────────────────────────────────────
const Stack = createNativeStackNavigator();

function HomeStack({ onOpenMenu }) {
  return (
    <Stack.Navigator
      screenOptions={({ navigation, back }) => ({
        header: () => (
          <AppHeader
            navigation={navigation}
            back={back}
            onOpenMenu={onOpenMenu}
          />
        ),
      })}
    >
      <Stack.Screen name="HomeScreen" component={HomeScreen} />
      <Stack.Screen name="MatchScreen" component={MatchScreen} />
      <Stack.Screen
        name="MatchsimulatorScreen"
        component={MatchsimulatorScreen}
      />
    </Stack.Navigator>
  );
}

// ─── Bottom Tab Navigator ──────────────────────────────────────────────────
const Tab = createBottomTabNavigator();

function TabNavigator({ onOpenMenu }) {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: false,
        tabBarActiveTintColor: "#7C3AED",
        tabBarInactiveTintColor: "#aaa",
        tabBarStyle: {
          backgroundColor: "#fff",
          borderTopColor: "#f0f0f0",
          height: 60,
          paddingBottom: 8,
        },
        tabBarIcon: ({ focused, color }) => {
          const icons = {
            Home: focused ? "home" : "home-outline",
            Favorites: focused ? "heart" : "heart-outline",
            New: "add-circle-outline",
            Videos: focused ? "videocam" : "videocam-outline",
            Profile: focused ? "person" : "person-outline",
          };
          return <Ionicons name={icons[route.name]} size={26} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home">
        {() => <HomeStack onOpenMenu={onOpenMenu} />}
      </Tab.Screen>
      <Tab.Screen name="Favorites">
        {() => <PlaceholderScreen label="Favorites" />}
      </Tab.Screen>
      <Tab.Screen name="New">
        {() => <PlaceholderScreen label="New Match" />}
      </Tab.Screen>
      <Tab.Screen name="Videos">
        {() => <PlaceholderScreen label="Videos" />}
      </Tab.Screen>
      <Tab.Screen name="Profile">
        {() => <PlaceholderScreen label="Profile" />}
      </Tab.Screen>
    </Tab.Navigator>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  <NavigationContainer>
    <statusbar style="dark" />
    <TabNavigator onOpenMenu={() => setMenuOpen(true)} />
  </NavigationContainer>;
}

/*************  code de claude à tester à la place de l'autre  ********************************:



import { registerRootComponent } from "expo";
import { useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import HomeScreen from "./screens/HomeScreen";
import MatchScreen from "./screens/MatchScreen";
import MatchsimulatorScreen from "./screens/MatchsimulatorScreen";

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function PlaceholderScreen({ route }) {
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <Text>{route.name}</Text>
    </View>
  );
}

function HomeStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="HomeScreen" component={HomeScreen} />
      <Stack.Screen name="MatchScreen" component={MatchScreen} />
      <Stack.Screen name="MatchsimulatorScreen" component={MatchsimulatorScreen} />
    </Stack.Navigator>
  );
}

function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: false,
        tabBarActiveTintColor: "#7C3AED",
        tabBarInactiveTintColor: "#aaa",
        tabBarStyle: {
          backgroundColor: "#fff",
          borderTopColor: "#f0f0f0",
          height: 60,
          paddingBottom: 8,
        },
        tabBarIcon: ({ focused, color }) => {
          const icons = {
            Home: focused ? "home" : "home-outline",
            Favorites: focused ? "heart" : "heart-outline",
            New: "add-circle-outline",
            Videos: focused ? "videocam" : "videocam-outline",
            Profile: focused ? "person" : "person-outline",
          };
          return <Ionicons name={icons[route.name]} size={26} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeStack} />
      <Tab.Screen name="Favorites" component={PlaceholderScreen} />
      <Tab.Screen name="New" component={PlaceholderScreen} />
      <Tab.Screen name="Videos" component={PlaceholderScreen} />
      <Tab.Screen name="Profile" component={PlaceholderScreen} />
    </Tab.Navigator>
  );
}

function Root() {
  return (
    <NavigationContainer>
      <TabNavigator />
    </NavigationContainer>
  );
}

registerRootComponent(Root);*/
