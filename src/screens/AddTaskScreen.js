import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
} from "react-native";
import { useDispatch } from "react-redux";
import { useTheme } from "../context/ThemeContext";
import { addTask } from "../store/taskSlice";

const AddTaskScreen = ({ navigation }) => {
  const { theme, isDarkMode } = useTheme();
  const dispatch = useDispatch();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};

    if (!title.trim()) {
      newErrors.title = "Task title is required";
    } else if (title.trim().length < 3) {
      newErrors.title = "Task title must be at least 3 characters";
    } else if (title.trim().length > 100) {
      newErrors.title = "Task title must be less than 100 characters";
    }

    if (description.trim().length > 500) {
      newErrors.description = "Description must be less than 500 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSaveTask = () => {
    if (validateForm()) {
      const taskData = {
        title: title.trim(),
        description: description.trim(),
      };

      dispatch(addTask(taskData));

      Alert.alert("Success", "Task added successfully!", [
        {
          text: "OK",
          onPress: () => navigation.goBack(),
        },
      ]);
    }
  };

  const handleCancel = () => {
    if (title.trim() || description.trim()) {
      Alert.alert(
        "Discard Changes",
        "Are you sure you want to discard your changes?",
        [
          { text: "Keep Editing", style: "cancel" },
          {
            text: "Discard",
            style: "destructive",
            onPress: () => navigation.goBack(),
          },
        ]
      );
    } else {
      navigation.goBack();
    }
  };

  const styles = createStyles(theme);

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <StatusBar
        barStyle={isDarkMode ? "light-content" : "dark-content"}
        backgroundColor={theme.backgroundColor}
      />

      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.form}>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Task Title *</Text>
            <TextInput
              style={[styles.input, errors.title && styles.inputError]}
              value={title}
              onChangeText={setTitle}
              placeholder="Enter task title..."
              placeholderTextColor={theme.secondaryColor}
              maxLength={100}
              returnKeyType="next"
              blurOnSubmit={false}
            />
            {errors.title && (
              <Text style={styles.errorText}>{errors.title}</Text>
            )}
            <Text style={styles.characterCount}>
              {title.length}/100 characters
            </Text>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Description (Optional)</Text>
            <TextInput
              style={[
                styles.input,
                styles.textArea,
                errors.description && styles.inputError,
              ]}
              value={description}
              onChangeText={setDescription}
              placeholder="Enter task description..."
              placeholderTextColor={theme.secondaryColor}
              multiline
              numberOfLines={4}
              maxLength={500}
              textAlignVertical="top"
            />
            {errors.description && (
              <Text style={styles.errorText}>{errors.description}</Text>
            )}
            <Text style={styles.characterCount}>
              {description.length}/500 characters
            </Text>
          </View>
        </View>
      </ScrollView>

      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[styles.button, styles.cancelButton]}
          onPress={handleCancel}
          activeOpacity={0.7}
        >
          <Text style={[styles.buttonText, styles.cancelButtonText]}>
            Cancel
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.button,
            styles.saveButton,
            !title.trim() && styles.disabledButton,
          ]}
          onPress={handleSaveTask}
          disabled={!title.trim()}
          activeOpacity={0.7}
        >
          <Text style={styles.buttonText}>Save Task</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
};

const createStyles = (theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.backgroundColor,
    },
    scrollContainer: {
      flexGrow: 1,
    },
    form: {
      flex: 1,
      padding: 20,
    },
    inputGroup: {
      marginBottom: 24,
    },
    label: {
      fontSize: 16,
      fontWeight: "600",
      color: theme.textColor,
      marginBottom: 8,
    },
    input: {
      borderWidth: 1,
      borderColor: theme.borderColor,
      borderRadius: 8,
      padding: 12,
      fontSize: 16,
      color: theme.textColor,
      backgroundColor: theme.cardBackground,
    },
    textArea: {
      height: 100,
      paddingTop: 12,
    },
    inputError: {
      borderColor: theme.dangerColor,
    },
    errorText: {
      color: theme.dangerColor,
      fontSize: 14,
      marginTop: 4,
    },
    characterCount: {
      fontSize: 12,
      color: theme.secondaryColor,
      textAlign: "right",
      marginTop: 4,
    },
    buttonContainer: {
      flexDirection: "row",
      padding: 20,
      paddingTop: 12,
      borderTopWidth: 1,
      borderTopColor: theme.borderColor,
    },
    button: {
      flex: 1,
      paddingVertical: 14,
      borderRadius: 8,
      alignItems: "center",
      justifyContent: "center",
    },
    cancelButton: {
      backgroundColor: "transparent",
      borderWidth: 1,
      borderColor: theme.secondaryColor,
      marginRight: 8,
    },
    saveButton: {
      backgroundColor: theme.primaryColor,
      marginLeft: 8,
    },
    disabledButton: {
      backgroundColor: theme.secondaryColor,
      opacity: 0.6,
    },
    buttonText: {
      fontSize: 16,
      fontWeight: "600",
      color: "#ffffff",
    },
    cancelButtonText: {
      color: theme.secondaryColor,
    },
  });

export default AddTaskScreen;
