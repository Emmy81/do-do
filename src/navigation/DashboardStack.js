import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/stack';

import DashboardScreen from '../screens/dashboard/DashboardScreen';
import TaskDetailsScreen from '../screens/dashboard/TaskDetailsScreen';

const Stack = createNativeStackNavigator();

const DashboardStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: true,
        headerTitle: 'Tasks',
        headerBackTitle: 'Back',
      }}
    >
      <Stack.Screen name="DashboardList" component={DashboardScreen} />
      <Stack.Screen name="TaskDetails" component={TaskDetailsScreen} />
    </Stack.Navigator>
  );
};

export default DashboardStack;
