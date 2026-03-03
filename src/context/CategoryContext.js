import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const CategoryContext = createContext();

// Simple ID generator
const generateId = () => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

// Default categories
const DEFAULT_CATEGORIES = [
  {
    id: 'work',
    name: 'Work',
    color: '#0084FF',
    icon: 'briefcase',
    taskCount: 0,
    createdAt: new Date().toISOString(),
  },
  {
    id: 'personal',
    name: 'Personal',
    color: '#FF6B6B',
    icon: 'person',
    taskCount: 0,
    createdAt: new Date().toISOString(),
  },
  {
    id: 'shopping',
    name: 'Shopping',
    color: '#51CF66',
    icon: 'cart',
    taskCount: 0,
    createdAt: new Date().toISOString(),
  },
];

export const CategoryProvider = ({ children }) => {
  const [categories, setCategories] = useState(DEFAULT_CATEGORIES);
  const [selectedCategory, setSelectedCategory] = useState(null);

  // Load categories from AsyncStorage on mount
  useEffect(() => {
    loadCategories();
  }, []);

  // Save categories to AsyncStorage whenever they change
  useEffect(() => {
    saveCategories();
  }, [categories]);

  const loadCategories = async () => {
    try {
      const savedCategories = await AsyncStorage.getItem('categories');
      if (savedCategories) {
        setCategories(JSON.parse(savedCategories));
      }
    } catch (error) {
      console.error('Error loading categories:', error);
    }
  };

  const saveCategories = async () => {
    try {
      await AsyncStorage.setItem('categories', JSON.stringify(categories));
    } catch (error) {
      console.error('Error saving categories:', error);
    }
  };

  const addCategory = (categoryData) => {
    const newCategory = {
      id: generateId(),
      name: categoryData.name,
      color: categoryData.color || '#999',
      icon: categoryData.icon || 'folder',
      taskCount: 0,
      createdAt: new Date().toISOString(),
    };
    setCategories([...categories, newCategory]);
    return newCategory;
  };

  const updateCategory = (categoryId, updates) => {
    setCategories(
      categories.map((category) =>
        category.id === categoryId
          ? { ...category, ...updates }
          : category
      )
    );
  };

  const deleteCategory = (categoryId) => {
    setCategories(categories.filter((category) => category.id !== categoryId));
  };

  const value = {
    categories,
    selectedCategory,
    setSelectedCategory,
    addCategory,
    updateCategory,
    deleteCategory,
  };

  return (
    <CategoryContext.Provider value={value}>{children}</CategoryContext.Provider>
  );
};
