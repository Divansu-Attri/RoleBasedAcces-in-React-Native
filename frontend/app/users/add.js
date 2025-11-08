import React, { useEffect, useState } from "react";
import { TextInput, Text, TouchableOpacity, StyleSheet, Alert, ScrollView } from "react-native";
import { Picker } from "@react-native-picker/picker";
import { useRouter } from "expo-router";
import api from "../../src/services/api";
import { useAuth } from "../../context/AuthContext";
import { SafeAreaView } from "react-native-safe-area-context";

export default function AddUser() {
  const router = useRouter();
  const { user } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("Employee");
  const [roles, setRoles] = useState([]);

  useEffect(() => {
    if (!user) return; 
    if (user?.role !== "Admin") router.replace("/dashboard");
    else fetchRoles();
  }, [user]);

  const fetchRoles = async () => {
    try {
      const res = await api.get("/users/roles");
      setRoles(res.data.roles);
      if (res.data.roles.includes("Employee")) setRole("Employee");
    } catch (err) {
      console.log(err);
      Alert.alert("Error", "Failed to load roles");
    }
  };

  const handleAdd = async () => {
    if (!name || !email || !password) return Alert.alert("Error", "All fields are required");

    try {
      await api.post("/users", { name, email, password, role });
      Alert.alert("Success", "User added");
      router.push("/users");
    } catch (err) {
      console.log(err);
      Alert.alert("Error", err.response?.data?.msg || "Failed to add user");
    }
  };

  return (
        <SafeAreaView style={{ flex: 1, backgroundColor: "#8f8080ff" }}>
    
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Add User</Text>

      <TextInput placeholder="Name" style={styles.input} value={name} onChangeText={setName} />
      <TextInput placeholder="Email" style={styles.input} value={email} onChangeText={setEmail} keyboardType="email-address" />
      <TextInput placeholder="Password" style={styles.input} value={password} onChangeText={setPassword} secureTextEntry />

      <Text style={styles.label}>Role</Text>
      <Picker selectedValue={role} onValueChange={setRole} style={styles.picker}>
        {roles.map((r) => (
          <Picker.Item key={r} label={r} value={r} />
        ))}
      </Picker>

      <TouchableOpacity style={styles.button} onPress={handleAdd}>
        <Text style={styles.buttonText}>Add User</Text>
      </TouchableOpacity>
       {/* Back Button */}
            <TouchableOpacity style={styles.backBtn} onPress={() => router.back("/users")}>
              <Text style={styles.backText}>← Back</Text>
            </TouchableOpacity>
    </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#8f8080ff" },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 20, textAlign: "center" },
  input: { borderWidth: 1, borderColor: "#ccc", borderRadius: 8, padding: 12, marginBottom: 12 },
  label: { fontWeight: "bold", marginBottom: 5 },
  picker: { marginBottom: 20 },
  button: { backgroundColor: "#28a745", padding: 15, borderRadius: 8 },
  buttonText: { color: "#fff", textAlign: "center", fontWeight: "bold" },
  backBtn: { 
    padding: 8, 
    marginTop: 15, 
    alignSelf: "flex-start", 
    backgroundColor: "#e0e0e0", 
    borderRadius: 6 
  },
  backText: { fontSize: 16 },
});
