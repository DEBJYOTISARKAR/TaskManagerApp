import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import {useTheme} from '../theme/ThemeContext';

interface Props {
  task: {
    id: string;
    title: string;
    completed: boolean;
  };
  onPress: () => void;
  onToggle: () => void;
  onDelete: () => void;
}

const TaskItem: React.FC<Props> = ({task, onPress, onToggle, onDelete}) => {
  const {theme} = useTheme();

  return (
    <TouchableOpacity
      style={[styles.container, {backgroundColor: theme.colors.card}]}
      onPress={onPress}>
      <TouchableOpacity onPress={onToggle}>
        <Text
          style={[
            styles.status,
            {color: theme.colors.primary},
            task.completed && styles.done,
          ]}>
          {task.completed ? '✓' : '○'}
        </Text>
      </TouchableOpacity>

      <Text
        style={[
          styles.title,
          {color: theme.colors.text},
          task.completed && styles.done,
        ]}>
        {task.title}
      </Text>

      <TouchableOpacity onPress={onDelete}>
        <Text style={[styles.delete, {color: theme.colors.danger}]}>🗑</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );
};

export default TaskItem;

/* ---------------- STYLES ---------------- */

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    padding: 16,
    alignItems: 'center',
    borderBottomWidth: 1,
  },
  title: {
    flex: 1,
    fontSize: 16,
  },
  status: {
    marginRight: 12,
    fontSize: 18,
  },
  delete: {
    marginLeft: 12,
    fontSize: 18,
  },
  done: {
    textDecorationLine: 'line-through',
    opacity: 0.6,
  },
});
