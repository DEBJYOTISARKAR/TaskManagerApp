import {createSlice, createAsyncThunk, PayloadAction} from '@reduxjs/toolkit';
import {Task} from '../../types/Task';
import {
  getTasksFromDB,
  insertTaskToDB,
  updateTaskInDB,
  deleteTaskFromDB,
} from '../../db/sqlite';

interface TaskState {
  tasks: Task[];
  loading: boolean;
}

const initialState: TaskState = {
  tasks: [],
  loading: false,
};

/* ---------- LOAD TASKS ---------- */
export const loadTasks = createAsyncThunk('tasks/load', async () => {
  return await getTasksFromDB();
});

const taskSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    addTask: (state, action: PayloadAction<Task>) => {
      state.tasks.push(action.payload);
      insertTaskToDB(action.payload);
    },

    updateTask: (state, action: PayloadAction<Task>) => {
      const index = state.tasks.findIndex(t => t.id === action.payload.id);
      if (index !== -1) {
        state.tasks[index] = action.payload;
        updateTaskInDB(action.payload);
      }
    },

    toggleTaskStatus: (state, action: PayloadAction<Task>) => {
      const index = state.tasks.findIndex(t => t.id === action.payload.id);
      if (index !== -1) {
        state.tasks[index].completed = !state.tasks[index].completed;
        updateTaskInDB(state.tasks[index]);
      }
    },

    deleteTask: (state, action: PayloadAction<string>) => {
      state.tasks = state.tasks.filter(t => t.id !== action.payload);
      deleteTaskFromDB(action.payload);
    },
  },
  extraReducers: builder => {
    builder
      .addCase(loadTasks.pending, state => {
        state.loading = true;
      })
      .addCase(loadTasks.fulfilled, (state, action) => {
        state.tasks = action.payload;
        state.loading = false;
      })
      .addCase(loadTasks.rejected, state => {
        state.loading = false;
      });
  },
});

export const {addTask, updateTask, toggleTaskStatus, deleteTask} =
  taskSlice.actions;

export default taskSlice.reducer;
