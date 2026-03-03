import React, { useContext } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { CategoryContext } from '../../context/CategoryContext';
import { TaskContext } from '../../context/TaskContext';

const CategoryDetailsScreen = ({ route, navigation }) => {
  const { categoryId } = route.params;
  const { categories } = useContext(CategoryContext);
  const { tasks } = useContext(TaskContext);

  const category = categories.find((c) => c.id === categoryId);
  const categoryTasks = tasks.filter((t) => t.categoryId === categoryId);

  if (!category) {
    return (
      <View style={styles.container}>
        <Text>Category not found</Text>
      </View>
    );
  }

  const renderTaskItem = ({ item }) => (
    <TouchableOpacity
      style={styles.taskCard}
      onPress={() => navigation.navigate('DashboardTab', { screen: 'TaskDetails', params: { taskId: item.id } })}
    >
      <Text style={styles.taskTitle}>{item.title}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={[styles.colorBadge, { backgroundColor: category.color }]} />
        <View>
          <Text style={styles.categoryName}>{category.name}</Text>
          <Text style={styles.taskCount}>{categoryTasks.length} tasks</Text>
        </View>
      </View>

      {categoryTasks.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyText}>No tasks in this category</Text>
        </View>
      ) : (
        <FlatList
          data={categoryTasks}
          keyExtractor={(item) => item.id}
          renderItem={renderTaskItem}
          contentContainerStyle={styles.listContent}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  colorBadge: {
    width: 50,
    height: 50,
    borderRadius: 8,
    marginRight: 16,
  },
  categoryName: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  taskCount: {
    fontSize: 12,
    color: '#999',
    marginTop: 4,
  },
  listContent: {
    padding: 16,
  },
  taskCard: {
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
  },
  taskTitle: {
    fontSize: 16,
    fontWeight: '500',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: '#999',
  },
});

export default CategoryDetailsScreen;
