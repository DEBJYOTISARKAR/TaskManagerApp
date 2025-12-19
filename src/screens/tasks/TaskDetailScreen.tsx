import React, {useLayoutEffect} from 'react';
import {View, Text, StyleSheet, TouchableOpacity, Alert} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {useDispatch, useSelector} from 'react-redux';
import {useTheme} from '../../theme/ThemeContext';

import {AppStackParamList} from '../../navigation/AppNavigator';
import {RootState} from '../../store';
import {toggleTaskStatus, deleteTask} from '../../store/slices/taskSlice';

type Props = NativeStackScreenProps<AppStackParamList, 'TaskDetail'>;

const TaskDetailScreen: React.FC<Props> = ({route, navigation}) => {
  const dispatch = useDispatch();
  const {taskId} = route.params;
  const {theme, toggleTheme} = useTheme();
  const task = useSelector((state: RootState) =>
    state.tasks.tasks.find(t => t.id === taskId),
  );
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
  useLayoutEffect(() => {
    navigation.setOptions({title: 'Task Details'});
  }, [navigation]);

  if (!task) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Task not found</Text>
      </View>
    );
  }

  const handleToggleStatus = () => {
    dispatch(toggleTaskStatus(task));
    navigation.goBack();
  };

  const handleDelete = () => {
    Alert.alert('Delete Task', 'Are you sure you want to delete this task?', [
      {text: 'Cancel', style: 'cancel'},
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => {
          dispatch(deleteTask(task.id));
          navigation.popToTop();
        },
      },
    ]);
  };

  return (
    <View
      style={[styles.container, {backgroundColor: theme.colors.background}]}>
      <Text style={[styles.title, {color: theme.colors.text}]}>
        {task.title}
      </Text>

      {!!task.description && (
        <Text style={[styles.description, {color: theme.colors.text}]}>
          {task.description}
        </Text>
      )}

      <Text style={[styles.status, {color: theme.colors.text}]}>
        Status: {task.completed ? 'Completed' : 'Pending'}
      </Text>

      <TouchableOpacity style={styles.primaryBtn} onPress={handleToggleStatus}>
        <Text style={styles.btnText}>
          {task.completed ? 'Mark as Incomplete' : 'Mark as Complete'}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.secondaryBtn}
        onPress={() => navigation.navigate('AddEditTask', {taskId: task.id})}>
        <Text style={styles.btnText}>Edit Task</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.deleteBtn} onPress={handleDelete}>
        <Text style={styles.deleteText}>Delete Task</Text>
      </TouchableOpacity>
    </View>
  );
};

export default TaskDetailScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  errorText: {
    textAlign: 'center',
    marginTop: 50,
    color: '#999',
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 12,
    color: 'black',
  },
  description: {
    fontSize: 16,
    color: '#555',
    marginBottom: 20,
  },
  status: {
    fontSize: 14,
    marginBottom: 30,
    color: '#777',
  },
  primaryBtn: {
    backgroundColor: '#6200ee',
    padding: 14,
    borderRadius: 8,
    marginBottom: 12,
  },
  secondaryBtn: {
    backgroundColor: '#03dac5',
    padding: 14,
    borderRadius: 8,
    marginBottom: 12,
  },
  deleteBtn: {
    marginTop: 30,
    padding: 14,
    borderRadius: 8,
    backgroundColor: '#ffebee',
  },
  btnText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: '600',
  },
  deleteText: {
    color: '#d32f2f',
    textAlign: 'center',
    fontWeight: '600',
  },
  themeBtn: {
    marginRight: 16,
  },
});
