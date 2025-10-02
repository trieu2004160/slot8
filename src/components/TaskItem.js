import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

const TaskItem = ({ task, onToggle, onDelete, theme }) => {
  const styles = createStyles(theme, task.completed);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.content}
        onPress={onToggle}
        activeOpacity={0.7}
      >
        <View style={styles.checkbox}>
          {task.completed && <Text style={styles.checkmark}>✓</Text>}
        </View>

        <View style={styles.textContainer}>
          <Text style={styles.title}>{task.title}</Text>
          {task.description ? (
            <Text style={styles.description}>{task.description}</Text>
          ) : null}
          <Text style={styles.date}>{formatDate(task.createdAt)}</Text>
        </View>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.deleteButton}
        onPress={onDelete}
        activeOpacity={0.7}
      >
        <Text style={styles.deleteText}>🗑️</Text>
      </TouchableOpacity>
    </View>
  );
};

const createStyles = (theme, isCompleted) =>
  StyleSheet.create({
    container: {
      flexDirection: "row",
      backgroundColor: theme.cardBackground,
      borderRadius: 12,
      marginBottom: 12,
      shadowColor: theme.shadowColor,
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
    },
    content: {
      flex: 1,
      flexDirection: "row",
      padding: 16,
      alignItems: "flex-start",
    },
    checkbox: {
      width: 24,
      height: 24,
      borderRadius: 12,
      borderWidth: 2,
      borderColor: isCompleted ? theme.successColor : theme.borderColor,
      backgroundColor: isCompleted ? theme.successColor : "transparent",
      alignItems: "center",
      justifyContent: "center",
      marginRight: 12,
      marginTop: 2,
    },
    checkmark: {
      color: "#ffffff",
      fontSize: 14,
      fontWeight: "bold",
    },
    textContainer: {
      flex: 1,
    },
    title: {
      fontSize: 16,
      fontWeight: "600",
      color: theme.textColor,
      textDecorationLine: isCompleted ? "line-through" : "none",
      opacity: isCompleted ? 0.6 : 1,
      marginBottom: 4,
    },
    description: {
      fontSize: 14,
      color: theme.secondaryColor,
      textDecorationLine: isCompleted ? "line-through" : "none",
      opacity: isCompleted ? 0.6 : 1,
      marginBottom: 8,
      lineHeight: 20,
    },
    date: {
      fontSize: 12,
      color: theme.secondaryColor,
      opacity: 0.8,
    },
    deleteButton: {
      padding: 16,
      alignItems: "center",
      justifyContent: "center",
    },
    deleteText: {
      fontSize: 18,
    },
  });

export default TaskItem;
