import { saveTasksToStorage } from "../utils/storage";

// Middleware to automatically save tasks to AsyncStorage when state changes
export const taskPersistenceMiddleware = (store) => (next) => (action) => {
  const result = next(action);

  // Only save to storage for task-related actions
  const taskActions = [
    "tasks/addTask",
    "tasks/toggleTaskCompletion",
    "tasks/deleteTask",
    "tasks/loadTasks",
  ];

  if (taskActions.includes(action.type)) {
    const state = store.getState();
    const tasks = state.tasks.tasks;

    // Save to AsyncStorage asynchronously (don't block the action)
    saveTasksToStorage(tasks).catch((error) => {
      console.error("Failed to save tasks to storage:", error);
    });
  }

  return result;
};
