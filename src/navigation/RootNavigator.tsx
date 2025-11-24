import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import DetailsScreen from '../screens/DetailsScreen';
import ModalScreen from '../screens/ModalsScreen';
import CustomHeader from '../components/CustomHeader';
import TabNavigator from './TabNavigator';

export type RootStackParamList = {
  Tabs: undefined;
  Details: undefined;
  Modal: undefined;

};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        header: (props) => <CustomHeader {...props} />,
        freezeOnBlur: false,
      }}>
  <Stack.Screen 
        name="Tabs" 
        component={TabNavigator}
        options={{ headerShown: false }}
      />

      {/* Regular screens */}
      <Stack.Screen name="Details" component={DetailsScreen} />

      {/* Modal Example */}
      <Stack.Screen
        name="Modal"
        component={ModalScreen}
        options={{ presentation: 'modal', title: 'Modal', freezeOnBlur:false }}
      />
    </Stack.Navigator>
  );
}
