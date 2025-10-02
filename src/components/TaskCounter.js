import React from "react";
import { View, Text, StyleSheet } from "react-native";

const TaskCounter = ({ counts, theme }) => {
  const styles = createStyles(theme);

  return (
    <View style={styles.container}>
      <View style={styles.counterItem}>
        <Text style={styles.counterNumber}>{counts.total}</Text>
        <Text style={styles.counterLabel}>Total</Text>
      </View>

      <View style={styles.separator} />

      <View style={styles.counterItem}>
        <Text style={[styles.counterNumber, { color: theme.successColor }]}>
          {counts.completed}
        </Text>
        <Text style={styles.counterLabel}>Completed</Text>
      </View>

      <View style={styles.separator} />

      <View style={styles.counterItem}>
        <Text style={[styles.counterNumber, { color: theme.primaryColor }]}>
          {counts.pending}
        </Text>
        <Text style={styles.counterLabel}>Pending</Text>
      </View>
    </View>
  );
};

const createStyles = (theme) =>
  StyleSheet.create({
    container: {
      flexDirection: "row",
      backgroundColor: theme.cardBackground,
      borderRadius: 12,
      padding: 16,
      alignItems: "center",
      justifyContent: "space-around",
    },
    counterItem: {
      alignItems: "center",
      flex: 1,
    },
    counterNumber: {
      fontSize: 24,
      fontWeight: "bold",
      color: theme.textColor,
      marginBottom: 4,
    },
    counterLabel: {
      fontSize: 12,
      color: theme.secondaryColor,
      textTransform: "uppercase",
      fontWeight: "600",
    },
    separator: {
      width: 1,
      height: 40,
      backgroundColor: theme.borderColor,
      marginHorizontal: 16,
    },
  });

export default TaskCounter;
