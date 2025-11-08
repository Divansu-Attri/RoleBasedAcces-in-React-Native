import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Alert, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import api from "../src/services/api";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const router = useRouter();

  const handleRegister = async () => {
    try {
      await api.post("/auth/register", form);
      Alert.alert("Success", "Account created successfully!");
      router.replace("/login"); // Navigate to login page
    } catch (err) {
      Alert.alert("Error", err.response?.data?.message || "Failed to register");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Register</Text>

      <TextInput
        placeholder="Name"
        style={styles.input}
        value={form.name}
        onChangeText={(t) => setForm({ ...form, name: t })}
      />

      <TextInput
        placeholder="Email"
        style={styles.input}
        value={form.email}
        onChangeText={(t) => setForm({ ...form, email: t })}
      />

      <TextInput
        placeholder="Password"
        secureTextEntry
        style={styles.input}
        value={form.password}
        onChangeText={(t) => setForm({ ...form, password: t })}
      />

      <TouchableOpacity style={styles.button} onPress={handleRegister}>
        <Text style={styles.buttonText}>Register</Text>
      </TouchableOpacity>

      {/* Already have account */}
      <TouchableOpacity onPress={() => router.replace("/login")}>
        <Text style={styles.loginText}>
           <Text style={styles.loginLink}>Already have an account? Log In</Text>
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 20,  backgroundColor: "#8f8080ff"  },
  title: { fontSize: 28, fontWeight: "bold", textAlign: "center", marginBottom: 20 },
  input: { borderWidth: 1, borderColor: "#ccc", borderRadius: 8, padding: 12, marginBottom: 10 },
  button: { backgroundColor: "#3f4e5eff", padding: 14, borderRadius: 8, marginTop: 10 },
  buttonText: { color: "#fff", textAlign: "center", fontWeight: "bold" },
  loginText: { textAlign: "center", marginTop: 15, color: "#555" },
  loginLink: { color: "#3f4e5eff", fontWeight: "bold" },
});
