import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from '../screens/HomeScreen';
import ProfileScreen from '../screens/ ProfileScreen';
import ModulesNavigators from './ModulesNavigators';
import MyAppointments from '../screens/MyAppointments';
import { useSelector } from 'react-redux';



const Tab = createBottomTabNavigator();

const TabNavigator = () => {
   const t = useSelector((state:any) => state.i18n.translations);
  return (
    <Tab.Navigator  screenOptions={{
    headerShown: false, // ✅ hides the header for all screens
  }}>
      <Tab.Screen  name="Home" component={HomeScreen} />
       <Tab.Screen name="Appointments" component={MyAppointments} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
      
    </Tab.Navigator>
  );
};

export default TabNavigator;
