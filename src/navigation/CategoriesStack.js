import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/stack';

import CategoriesScreen from '../screens/categories/CategoriesScreen';
import CategoryDetailsScreen from '../screens/categories/CategoryDetailsScreen';

const Stack = createNativeStackNavigator();

const CategoriesStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: true,
        headerTitle: 'Categories',
        headerBackTitle: 'Back',
      }}
    >
      <Stack.Screen name="CategoriesList" component={CategoriesScreen} />
      <Stack.Screen name="CategoryDetails" component={CategoryDetailsScreen} />
    </Stack.Navigator>
  );
};

export default CategoriesStack;
