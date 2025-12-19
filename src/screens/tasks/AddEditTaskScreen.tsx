import React, {useLayoutEffect, useState, useEffect} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {useDispatch, useSelector} from 'react-redux';

import {AppStackParamList} from '../../navigation/AppNavigator';
import {RootState, AppDispatch} from '../../store';
import {addTask, updateTask} from '../../store/slices/taskSlice';
import {scheduleTaskReminder} from '../../services/notificationService';
import {useTheme} from '../../theme/ThemeContext';

type Props = NativeStackScreenProps<AppStackParamList, 'AddEditTask'>;

const AddEditTaskScreen: React.FC<Props> = ({route, navigation}) => {
  const dispatch = useDispatch<AppDispatch>();
  const {theme, toggleTheme} = useTheme();

  /** Header theme toggle */
  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <TouchableOpacity onPress={toggleTheme} style={{marginRight: 16}}>
          <Text style={{fontSize: 18}}>
            {theme.mode === 'dark' ? '☀️' : '🌙'}
          </Text>
        </TouchableOpacity>
      ),
    });
  }, [navigation, toggleTheme, theme.mode]);

  const taskId = route.params?.taskId;

  const task = useSelector((state: RootState) =>
    taskId ? state.tasks.tasks.find(t => t.id === taskId) : undefined,
  );

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    if (task) {
      setTitle(task.title);
      setDescription(task.description ?? '');
    }
  }, [task]);

  useLayoutEffect(() => {
    navigation.setOptions({
      title: taskId ? 'Edit Task' : 'Add Task',
    });
  }, [navigation, taskId]);

  const handleSave = async () => {
    if (!title.trim()) {
      Alert.alert('Validation', 'Task title is required');
      return;
    }

    if (task) {
      await dispatch(updateTask({...task, title, description}));
    } else {
      await dispatch(addTask({title, description}));
      scheduleTaskReminder('Task Reminder', title, Date.now() + 3600000);
    }

    navigation.goBack();
  };

  return (
    <KeyboardAvoidingView
      style={{
        flex: 1,
        padding: 20,
        backgroundColor: theme.colors.background,
      }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View>
        <Text style={{color: theme.colors.text, marginBottom: 6}}>Title</Text>

        <TextInput
          value={title}
          onChangeText={setTitle}
          placeholder="Enter task title"
          placeholderTextColor={theme.colors.placeholder}
          style={{
            borderWidth: 1,
            borderColor: theme.colors.border,
            color: theme.colors.text,
            padding: 12,
            borderRadius: 8,
            marginBottom: 16,
          }}
        />

        <Text style={{color: theme.colors.text, marginBottom: 6}}>
          Description
        </Text>

        <TextInput
          value={description}
          onChangeText={setDescription}
          placeholder="Optional description"
          placeholderTextColor={theme.colors.placeholder}
          multiline
          style={{
            borderWidth: 1,
            borderColor: theme.colors.border,
            color: theme.colors.text,
            padding: 12,
            borderRadius: 8,
            height: 100,
            textAlignVertical: 'top',
          }}
        />

        <TouchableOpacity
          onPress={handleSave}
          style={{
            backgroundColor: theme.colors.primary,
            padding: 16,
            borderRadius: 8,
            marginTop: 24,
          }}>
          <Text style={{color: '#fff', textAlign: 'center', fontWeight: '600'}}>
            {taskId ? 'Update Task' : 'Save Task'}
          </Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
};

export default AddEditTaskScreen;
