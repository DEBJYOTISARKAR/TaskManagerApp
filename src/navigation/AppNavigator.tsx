import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import TaskListScreen from '../screens/tasks/TaskListScreen';
import AddEditTaskScreen from '../screens/tasks/AddEditTaskScreen';
import TaskDetailScreen from '../screens/tasks/TaskDetailScreen';

export type AppStackParamList = {
  TaskList: undefined;
  AddEditTask: {taskId?: string};
  TaskDetail: {taskId: string};
};

const Stack = createNativeStackNavigator<AppStackParamList>();

const AppNavigator = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="TaskList"
        component={TaskListScreen}
        options={{title: 'My Tasks'}}
      />
      <Stack.Screen
        name="AddEditTask"
        component={AddEditTaskScreen}
        options={{title: 'Task'}}
      />
      <Stack.Screen
        name="TaskDetail"
        component={TaskDetailScreen}
        options={{title: 'Task Detail'}}
      />
    </Stack.Navigator>
  );
};

export default AppNavigator;
