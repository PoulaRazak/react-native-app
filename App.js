import './global.css';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomePage from './screens/home'
import Meals from './screens/meals';
import Profile from './screens/profile';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from "@expo/vector-icons/Ionicons";

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <SafeAreaView style={{flex:1}}>
    <NavigationContainer>
      <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#FF7622',
        tabBarInactiveTintColor: '#646982',
        tabBarStyle: {
          backgroundColor: '#1E1E2E',
        },
      }}
      >
        <Tab.Screen name="Home" component={HomePage}  options={{tabBarIcon: ({color, size}) => (<Ionicons name="home" size={size} color={color} />)}}/>
        <Tab.Screen name="Meals" component={Meals}  options={{tabBarIcon: ({color, size}) => (<Ionicons name="menu" size={size} color={color} />)}}/>
        <Tab.Screen name="Profile" component={Profile}  options={{tabBarIcon: ({color, size}) => (<Ionicons name="person" size={size} color={color} />)}}/>
      </Tab.Navigator>
    </NavigationContainer>
    </SafeAreaView>
  );
}
