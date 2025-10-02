import React, { useEffect } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
  StatusBar,
} from "react-native";
import { useSelector, useDispatch } from "react-redux";
import { useTheme } from "../context/ThemeContext";
import {
  selectAllTasks,
  selectTaskCounts,
  toggleTaskCompletion,
  deleteTask,
  loadTasks,
} from "../store/taskSlice";
import { loadTasksFromStorage } from "../utils/storage";
import TaskItem from "../components/TaskItem";
import TaskCounter from "../components/TaskCounter";

const TaskListScreen = ({ navigation }) => {
  const { theme, isDarkMode, toggleTheme } = useTheme();
  const dispatch = useDispatch();
  const tasks = useSelector(selectAllTasks);
  const taskCounts = useSelector(selectTaskCounts);

  useEffect(() => {
    loadInitialTasks();
  }, []);

  const loadInitialTasks = async () => {
    try {
      const savedTasks = await loadTasksFromStorage();
      dispatch(loadTasks(savedTasks));
    } catch (error) {
      console.error("Error loading tasks:", error);
    }
  };

  const handleToggleTask = (taskId) => {
    dispatch(toggleTaskCompletion(taskId));
  };

  const handleDeleteTask = (taskId, taskTitle) => {
    Alert.alert(
      "Delete Task",
      `Are you sure you want to delete "${taskTitle}"?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => dispatch(deleteTask(taskId)),
        },
      ]
    );
  };

  const renderTaskItem = ({ item }) => (
    <TaskItem
      task={item}
      onToggle={() => handleToggleTask(item.id)}
      onDelete={() => handleDeleteTask(item.id, item.title)}
      theme={theme}
    />
  );

  const styles = createStyles(theme);

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle={isDarkMode ? "light-content" : "dark-content"}
        backgroundColor={theme.backgroundColor}
      />

      <View style={styles.header}>
        <TaskCounter counts={taskCounts} theme={theme} />

        <View style={styles.headerButtons}>
          <TouchableOpacity
            style={[styles.button, styles.themeButton]}
            onPress={toggleTheme}
          >
            <Text style={styles.buttonText}>{isDarkMode ? "☀️" : "🌙"}</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, styles.addButton]}
            onPress={() => navigation.navigate("AddTask")}
          >
            <Text style={styles.buttonText}>+ Add Task</Text>
          </TouchableOpacity>
        </View>
      </View>

      {tasks.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No tasks yet!</Text>
          <Text style={styles.emptySubtext}>
            Tap "Add Task" to create your first task
          </Text>
        </View>
      ) : (
        <FlatList
          data={tasks}
          renderItem={renderTaskItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
};

const createStyles = (theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.backgroundColor,
    },
    header: {
      padding: 16,
      borderBottomWidth: 1,
      borderBottomColor: theme.borderColor,
    },
    headerButtons: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginTop: 12,
    },
    button: {
      paddingHorizontal: 16,
      paddingVertical: 8,
      borderRadius: 8,
      alignItems: "center",
      justifyContent: "center",
    },
    themeButton: {
      backgroundColor: theme.secondaryColor,
      minWidth: 50,
    },
    addButton: {
      backgroundColor: theme.primaryColor,
      flex: 1,
      marginLeft: 12,
    },
    buttonText: {
      color: "#ffffff",
      fontWeight: "600",
      fontSize: 16,
    },
    listContainer: {
      padding: 16,
    },
    emptyContainer: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      paddingHorizontal: 32,
    },
    emptyText: {
      fontSize: 24,
      fontWeight: "600",
      color: theme.textColor,
      marginBottom: 8,
    },
    emptySubtext: {
      fontSize: 16,
      color: theme.secondaryColor,
      textAlign: "center",
    },
  });

export default TaskListScreen;
