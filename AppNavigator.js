import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import InfluencerListScreen from '../screens/InfluencerListScreen';
import InfluencerDetailScreen from '../screens/InfluencerDetailScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="InfluencerList"
        screenOptions={{
          headerShown: false,
          animation: 'slide_from_right',
        }}
      >
        <Stack.Screen name="InfluencerList" component={InfluencerListScreen} />
        <Stack.Screen name="InfluencerDetail" component={InfluencerDetailScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}