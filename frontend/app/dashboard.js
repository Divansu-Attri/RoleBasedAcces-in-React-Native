import React, { useEffect } from "react";
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, ActivityIndicator } from "react-native";
import { useAuth } from "../context/AuthContext";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Dashboard() {
  const { user, logout, loading } = useAuth(); // add loading
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      // Navigate to login only after auth is loaded
      router.replace("/login");
    }
  }, [user, loading]);

  if (loading) {
    // Show spinner while auth loads
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#007bff" />
      </View>
    );
  }

  if (!user) return null; // while redirecting

  return (
        <SafeAreaView style={{ flex: 1, backgroundColor: "#8f8080ff" }}>
    
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Welcome, {user.name}</Text>
      <Text style={styles.role}>Role: {user.role}</Text>

      {user.role === "Admin" && (
        <TouchableOpacity style={styles.button} onPress={() => router.push("/users")}>
          <Text style={styles.buttonText}>Manage Users</Text>
        </TouchableOpacity>
      )}

      <TouchableOpacity style={[styles.button, { backgroundColor: "#dc3545" }]} onPress={logout}>
        <Text style={styles.buttonText}>Logout</Text>
      </TouchableOpacity>
    </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20,  backgroundColor: "#8f8080ff" },
  loadingContainer: { flex: 1, justifyContent: "center", alignItems: "center" },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 10 },
  role: { fontSize: 18, marginBottom: 20 },
  button: { backgroundColor: "#007bff", padding: 15, borderRadius: 8, marginVertical: 5 },
  buttonText: { color: "#fff", fontWeight: "bold", textAlign: "center" },
});
