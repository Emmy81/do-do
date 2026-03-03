import React from 'react';
import { TaskProvider } from './TaskContext';
import { CategoryProvider } from './CategoryContext';
import { UserPreferencesProvider } from './UserPreferencesContext';

export const CombinedProviders = ({ children }) => {
  return (
    <UserPreferencesProvider>
      <CategoryProvider>
        <TaskProvider>
          {children}
        </TaskProvider>
      </CategoryProvider>
    </UserPreferencesProvider>
  );
};
