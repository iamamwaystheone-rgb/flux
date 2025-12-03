import React from 'react';
import { SafeAreaView } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { WalletProvider } from '@wallet/core/react';
import PortfolioScreen from './src/screens/Portfolio';
import SendScreen from './src/screens/Send';
import ReceiveScreen from './src/screens/Receive';
import SettingsScreen from './src/screens/Settings';

const Tab = createBottomTabNavigator();
export default function App() {
  return (
    <WalletProvider>
      <NavigationContainer>
        <SafeAreaView style={{ flex: 1 }}>
          <Tab.Navigator>
            <Tab.Screen name="Portfolio" component={PortfolioScreen} />
            <Tab.Screen name="Send" component={SendScreen} />
            <Tab.Screen name="Receive" component={ReceiveScreen} />
            <Tab.Screen name="Settings" component={SettingsScreen} />
          </Tab.Navigator>
        </SafeAreaView>
      </NavigationContainer>
    </WalletProvider>
  );
}
