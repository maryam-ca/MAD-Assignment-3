import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { View, Text } from 'react-native';

import HomeScreen from '../screens/HomeScreen';
import ProductScreen from '../screens/ProductScreen';
import CartScreen from '../screens/CartScreen';
import AccountScreen from '../screens/AccountScreen';
import MessagesScreen from '../screens/MessagesScreen';
import DmScreen from '../screens/DmScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function HomeStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="Product" component={ProductScreen} />
    </Stack.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarActiveTintColor: '#FF6A00',
          tabBarInactiveTintColor: '#6B7280',
          tabBarStyle: {
            borderTopColor: '#E5E7EB',
            height: 64,
            paddingTop: 8,
            paddingBottom: 8,
          },
          tabBarLabelStyle: { fontSize: 12, fontWeight: '800' },
          tabBarIcon: ({ color, focused, size }) => {
            if (route.name === 'dm') {
              return (
                <View
                  style={{
                    width: 40,
                    height: 34,
                    borderRadius: 10,
                    backgroundColor: '#6D28D9',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Text style={{ color: '#fff', fontWeight: '900', fontSize: 14 }}>dm</Text>
                </View>
              );
            }

            const iconSize = size ?? 22;
            const common = { size: iconSize, color };

            if (route.name === 'Home') return <Ionicons name={focused ? 'home' : 'home-outline'} {...common} />;
            if (route.name === 'Messages')
              return <Ionicons name={focused ? 'chatbubble' : 'chatbubble-ellipses-outline'} {...common} />;
            if (route.name === 'Cart') return <Ionicons name={focused ? 'cart' : 'cart-outline'} {...common} />;
            if (route.name === 'Account') return <Ionicons name={focused ? 'person' : 'person-outline'} {...common} />;

            return <Ionicons name="ellipse-outline" {...common} />;
          },
        })}
      >
        <Tab.Screen name="Home" component={HomeStack} />
        <Tab.Screen name="Messages" component={MessagesScreen} />
        <Tab.Screen name="dm" component={DmScreen} />
        <Tab.Screen
          name="Cart"
          component={CartScreen}
          options={{
            tabBarBadge: 2,
            tabBarBadgeStyle: { backgroundColor: '#EF4444', color: '#fff', fontWeight: '900' },
          }}
        />
        <Tab.Screen name="Account" component={AccountScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
