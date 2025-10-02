import AsyncStorage from "@react-native-async-storage/async-storage";

const TASKS_STORAGE_KEY = "@TaskManager:tasks";

export const saveTasksToStorage = async (tasks) => {
  try {
    const jsonValue = JSON.stringify(tasks);
    await AsyncStorage.setItem(TASKS_STORAGE_KEY, jsonValue);
    console.log("Tasks saved to storage successfully");
  } catch (error) {
    console.error("Error saving tasks to storage:", error);
    throw error;
  }
};

export const loadTasksFromStorage = async () => {
  try {
    const jsonValue = await AsyncStorage.getItem(TASKS_STORAGE_KEY);
    if (jsonValue != null) {
      const tasks = JSON.parse(jsonValue);
      console.log("Tasks loaded from storage successfully");
      return tasks;
    }
    return [];
  } catch (error) {
    console.error("Error loading tasks from storage:", error);
    return [];
  }
};

export const clearTasksFromStorage = async () => {
  try {
    await AsyncStorage.removeItem(TASKS_STORAGE_KEY);
    console.log("Tasks cleared from storage successfully");
  } catch (error) {
    console.error("Error clearing tasks from storage:", error);
    throw error;
  }
};
