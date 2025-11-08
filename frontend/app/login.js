import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Alert, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth();
  const router = useRouter();

const handleLogin = async () => {
  if (!email || !password) {
    Alert.alert("Error", "Please enter both email and password");
    return;
  }
  try {
    await login(email, password); // AuthContext me login call
    Alert.alert("Success", "Logged in successfully!");
    router.replace("/dashboard");
  } catch (err) {
    Alert.alert("Error", err.response?.data?.message || "Login failed");
  }
};

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>

       {/* Admin info text */}
      <Text style={styles.adminText}>
        If you want to access Admin Panel, then login with:
        {"\n"}Email: <Text style={styles.adminHighlight}>admin@gmail.com</Text>
        {"\n"}Password: <Text style={styles.adminHighlight}>admin123</Text>
      </Text>

      <TextInput
        placeholder="Email"
        style={styles.input}
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <TextInput
        placeholder="Password"
        secureTextEntry
        style={styles.input}
        value={password}
        onChangeText={setPassword}
      />

      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.replace("/register")}>
        <Text style={styles.registerText}>
           <Text style={styles.registerLink}>Don’t have an account? Register</Text>
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 20,  backgroundColor: "#8f8080ff"  },
  title: { fontSize: 28, fontWeight: "bold", textAlign: "center", marginBottom: 20 },
  adminText: { textAlign: "center", marginBottom: 20, color: "#333" },
  adminHighlight: { fontWeight: "bold", color: "#3f4e5eff" },
  input: { borderWidth: 1, borderColor: "#ccc", borderRadius: 8, padding: 12, marginBottom: 10 },
  button: { backgroundColor: "#3f4e5eff", padding: 14, borderRadius: 8, marginTop: 10 },
  buttonText: { color: "#fff", textAlign: "center", fontWeight: "bold" },
  registerText: { textAlign: "center", marginTop: 15, color: "#555" },
  registerLink: { color: "#3f4e5eff", fontWeight: "bold" },
});
