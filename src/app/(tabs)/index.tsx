import { Link } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

import ScreenLayout from "@/components/ScreenLayout";

export default function HomeScreen() {
  return (
    <ScreenLayout
      eyebrow="ATLAS / ODYSSEY"
      title="Train with purpose."
      subtitle="Your training journey, all in one place."
    >
      <View style={styles.card}>
        <Text style={styles.cardLabel}>TODAY</Text>
        <Text style={styles.cardTitle}>Ready when you are.</Text>
        <Text style={styles.cardDescription}>
          Your workouts, exercises, and progress will live here.
        </Text>

        <Link href="/workout" asChild>
          <Pressable style={styles.button}>
            <Text style={styles.buttonText}>View Workout</Text>
          </Pressable>
        </Link>
      </View>
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#1B241D",
    borderRadius: 20,
    padding: 24,
    gap: 14,
    borderWidth: 1,
    borderColor: "#303D32",
  },
  cardLabel: {
    color: "#C6F36B",
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 2,
  },
  cardTitle: {
    color: "#F2F5F0",
    fontSize: 23,
    fontWeight: "700",
  },
  cardDescription: {
    color: "#9AA69A",
    fontSize: 14,
    lineHeight: 22,
  },
  button: {
    backgroundColor: "#C6F36B",
    borderRadius: 12,
    padding: 15,
    alignItems: "center",
    marginTop: 8,
  },
  buttonText: {
    color: "#101612",
    fontWeight: "800",
    fontSize: 14,
  },
});
