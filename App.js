import { Pressable } from 'react-native';
import './global.css';

import Home from './screens/HomeScreen';
import Menu from './screens/Menu';
import Login from './screens/LoginScreen';
import Details from "./screens/MealDetails";
import Onboarding from './screens/OnboardingScreen';
import Profile from './screens/ProfileScreen';
import Cart from './screens/CartScreen';

import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import FontAwesome from '@expo/vector-icons/FontAwesome';
import AntDesign from '@expo/vector-icons/AntDesign';
import Ionicons from '@expo/vector-icons/Ionicons';
import Entypo from '@expo/vector-icons/Entypo';

import { SafeAreaView } from 'react-native-safe-area-context';

const Stack = createNativeStackNavigator();
const Bottom = createBottomTabNavigator();

function BottomBar() {
  return (
    <Bottom.Navigator
      initialRouteName="Home"
      screenOptions={{
        tabBarActiveTintColor: "orange",
        headerShown: false,
        tabBarStyle: {
          backgroundColor: "white",
          paddingTop: 10,
          height: 60,
          borderTopRightRadius: 25,
          borderTopLeftRadius: 25
        }
      }}
    >

      <Bottom.Screen
        name="Home"
        component={Home}
        options={{
          tabBarIcon: ({ color, size }) => (
            <FontAwesome name="home" size={size} color={color} />
          ),
        }}
      />

      <Bottom.Screen
        name="Menu"
        component={Menu}
        options={{
          tabBarIcon: ({ color, size }) => (
            <AntDesign name="menu" size={size} color={color} />
          ),
        }}
      />

      <Bottom.Screen
        name="Profile"
        component={Profile}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="person" size={size} color={color} />
          ),
        }}
      />

      <Bottom.Screen
        name="Cart"
        component={Cart}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Entypo name="shopping-cart" size={size} color={color} />
          ),
        }}
      />

    </Bottom.Navigator>
  );
}

export default function App() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Pressable />

      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="Onboarding"
          screenOptions={{ headerShown: false }}
        >

          <Stack.Screen
            name="Onboarding"
            component={Onboarding}
          />

          <Stack.Screen
            name="Login"
            component={Login}
          />

          <Stack.Screen
            name="Bottom"
            component={BottomBar}
          />

          <Stack.Screen
            name="Details"
            component={Details}
          />

        </Stack.Navigator>
      </NavigationContainer>

    </SafeAreaView>
  );
}