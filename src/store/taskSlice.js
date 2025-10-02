import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  tasks: [],
  loading: false,
  error: null,
};

const taskSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    addTask: (state, action) => {
      const newTask = {
        id: Date.now().toString(),
        title: action.payload.title,
        description: action.payload.description,
        completed: false,
        createdAt: new Date().toISOString(),
      };
      state.tasks.push(newTask);
    },
    toggleTaskCompletion: (state, action) => {
      const task = state.tasks.find((task) => task.id === action.payload);
      if (task) {
        task.completed = !task.completed;
      }
    },
    deleteTask: (state, action) => {
      state.tasks = state.tasks.filter((task) => task.id !== action.payload);
    },
    loadTasks: (state, action) => {
      state.tasks = action.payload;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
    },
  },
});

export const {
  addTask,
  toggleTaskCompletion,
  deleteTask,
  loadTasks,
  setLoading,
  setError,
} = taskSlice.actions;

// Selectors
export const selectAllTasks = (state) => state.tasks.tasks;
export const selectCompletedTasks = (state) =>
  state.tasks.tasks.filter((task) => task.completed);
export const selectPendingTasks = (state) =>
  state.tasks.tasks.filter((task) => !task.completed);
export const selectTaskCounts = (state) => ({
  total: state.tasks.tasks.length,
  completed: state.tasks.tasks.filter((task) => task.completed).length,
  pending: state.tasks.tasks.filter((task) => !task.completed).length,
});

export default taskSlice.reducer;
