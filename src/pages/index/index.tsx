import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Image } from 'react-native';
import HotPage from '../HotPage';
import TrendPage from '../TrendPage';
import FavoritePage from '../FavoritePage';
import ProfilePage from '../ProfilePage';

const Tab = createBottomTabNavigator();

function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={{
            tabBarActiveTintColor: '#FF6666',
            tabBarInactiveTintColor: 'gray',
            tabBarStyle: {
              paddingBottom: 5,
              height: 60,
            },
            tabBarLabelStyle: {
              fontSize: 12,
              marginBottom: 5,
            },
          }}
        >
          <Tab.Screen 
            name="热门" 
            component={HotPage} 
            options={{
              headerShown: false,
              tabBarIcon: ({ color, size }) => (
                <Image 
                  source={require('./images/hot.png')}
                  style={{ width: 16, height: 16, tintColor: color }}
                />
              )
            }} 
          />
          <Tab.Screen 
            name="趋势" 
            component={TrendPage} 
            options={{
              headerShown: false,
              tabBarIcon: ({ color, size }) => (
                <Image 
                  source={require('./images/trend.png')}
                  style={{ width: 16, height: 16, tintColor: color }}
                />
              )
            }} 
          />
          <Tab.Screen 
            name="收藏" 
            component={FavoritePage} 
            options={{
              headerShown: false,
              tabBarIcon: ({ color, size }) => (
                <Image 
                  source={require('./images/favorite.png')}
                  style={{ width: 16, height: 16, tintColor: color }}
                />
              )
            }} 
          />
          <Tab.Screen 
            name="我的" 
            component={ProfilePage} 
            options={{
              headerShown: false,
              tabBarIcon: ({ color, size }) => (
                <Image 
                  source={require('./images/profile.png')}
                  style={{ width: 16, height: 16, tintColor: color }}
                />
              )
            }} 
          />
        </Tab.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

export default App;
