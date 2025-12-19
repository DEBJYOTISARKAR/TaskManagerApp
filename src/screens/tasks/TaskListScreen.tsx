import React, {useEffect, useCallback, useLayoutEffect} from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {NativeStackScreenProps} from '@react-navigation/native-stack';

import {RootState, AppDispatch} from '../../store';
import {loadTasks} from '../../store/slices/taskSlice';
import TaskItem from '../../components/TaskItem';
import {AppStackParamList} from '../../navigation/AppNavigator';
import {useTheme} from '../../theme/ThemeContext';

type Props = NativeStackScreenProps<AppStackParamList, 'TaskList'>;

const TaskListScreen: React.FC<Props> = ({navigation}) => {
  const dispatch = useDispatch<AppDispatch>();
  const {tasks, loading} = useSelector((state: RootState) => state.tasks);

  const {theme, toggleTheme} = useTheme();

  useEffect(() => {
    dispatch(loadTasks());
  }, [dispatch]);

  /* 🔥 Theme Toggle Button in Header */
  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <TouchableOpacity onPress={toggleTheme} style={styles.themeBtn}>
          <Text style={{color: theme.colors.primary}}>
            {theme.mode === 'dark' ? '☀️' : '🌙'}
          </Text>
        </TouchableOpacity>
      ),
    });
  }, [navigation, toggleTheme, theme]);

  const handleAddTask = () => {
    navigation.navigate('AddEditTask');
  };

  const renderItem = useCallback(
    ({item}: any) => (
      <TaskItem
        task={item}
        onPress={() => navigation.navigate('TaskDetail', {taskId: item.id})}
      />
    ),
    [navigation],
  );

  return (
    <View
      style={[styles.container, {backgroundColor: theme.colors.background}]}>
      {loading && <ActivityIndicator size="large" />}

      <FlatList
        data={tasks}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        contentContainerStyle={tasks.length === 0 && styles.emptyContainer}
        ListEmptyComponent={
          !loading ? (
            <Text style={[styles.emptyText, {color: theme.colors.text}]}>
              No tasks yet. Add your first task!
            </Text>
          ) : null
        }
      />

      {/* ➕ Add Task Button */}
      <TouchableOpacity
        style={[styles.fab, {backgroundColor: theme.colors.primary}]}
        onPress={handleAddTask}>
        <Text style={styles.fabText}>＋</Text>
      </TouchableOpacity>
    </View>
  );
};

export default TaskListScreen;

/* 🎨 STYLES */
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  emptyContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
  },
  fab: {
    position: 'absolute',
    right: 24,
    bottom: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 6,
  },
  fabText: {
    fontSize: 28,
    color: '#fff',
    lineHeight: 32,
  },
  themeBtn: {
    marginRight: 16,
  },
});
