import React, { useEffect, useState } from "react";
import { View, TextInput, Text, TouchableOpacity, StyleSheet, Alert, ScrollView, ActivityIndicator } from "react-native";
import { Picker } from "@react-native-picker/picker";
import { useRouter, useLocalSearchParams } from "expo-router";
import api from "../../../src/services/api";
import { useAuth } from "../../../context/AuthContext";
import { SafeAreaView } from "react-native-safe-area-context";

export default function EditUser() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { user: currentUser } = useAuth();

  const [user, setUser] = useState(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [roles, setRoles] = useState([]);
  const [newPassword, setNewPassword] = useState("");
  const [loading, setLoading] = useState(true); // loading state

  useEffect(() => {
    if (!currentUser || !id) return;

    const fetchData = async () => {
      try {
        // fetch user
        const res = await api.get(`/users/${id}`);
        setUser(res.data);
        setName(res.data.name);
        setEmail(res.data.email);
        setRole(res.data.role);

        // fetch roles if admin
        if (currentUser.role === "Admin") {
          const rolesRes = await api.get("/users/roles");
          setRoles(rolesRes.data.roles);
        }

        setLoading(false);
      } catch (err) {
        console.log(err);
        Alert.alert("Error", "Failed to fetch user");
        setTimeout(() => router.back(), 100); // delay navigation
      }
    };

    fetchData();
  }, [currentUser, id]);

  const handleUpdate = async () => {
    try {
      await api.put(`/users/${id}`, { name, email });
      if (currentUser.role === "Admin") await api.put(`/users/${id}/role`, { role });
      if (newPassword) await api.put(`/users/${id}/password`, { newPassword });

      Alert.alert("Success", "User updated");
      setTimeout(() => router.push("/users"), 100); // delay navigation
    } catch (err) {
      console.log(err);
      Alert.alert("Error", err.response?.data?.msg || "Update failed");
    }
  };

  if (loading) {
    return (
      <View style={[styles.container, { justifyContent: "center", alignItems: "center" }]}>
        <ActivityIndicator size="large" color="#007bff" />
      </View>
    );
  }

  return (
        <SafeAreaView style={{ flex: 1, backgroundColor: "#8f8080ff" }}>
    
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Edit User</Text>

      <TextInput
        placeholder="Name"
        style={styles.input}
        value={name}
        onChangeText={setName}
      />
      <TextInput
        placeholder="Email"
        style={styles.input}
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
      />

      {currentUser.role === "Admin" && (
        <>
          <Text style={styles.label}>Role</Text>
          <Picker
            selectedValue={role}
            onValueChange={setRole}
            style={styles.picker}
          >
            {roles.map((r) => (
              <Picker.Item key={r} label={r} value={r} />
            ))}
          </Picker>
        </>
      )}

      <TextInput
        placeholder="New Password (optional)"
        style={styles.input}
        value={newPassword}
        onChangeText={setNewPassword}
        secureTextEntry
      />

      <TouchableOpacity style={styles.button} onPress={handleUpdate}>
        <Text style={styles.buttonText}>Update User</Text>
      </TouchableOpacity>
    </ScrollView>
     {/* Back Button */}
          <TouchableOpacity style={styles.backBtn} onPress={() => router.push("/users")}>
            <Text style={styles.backText}>← Back</Text>
          </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20,  backgroundColor: "#8f8080ff" },
  backBtn: { 
    padding: 8, 
    marginBottom: 15, 
    alignSelf: "flex-start", 
    backgroundColor: "#e0e0e0", 
    borderRadius: 6 
  },
  backText: { fontSize: 16 },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 20, textAlign: "center" },
  input: { borderWidth: 1, borderColor: "#ccc", borderRadius: 8, padding: 12, marginBottom: 12 },
  label: { fontWeight: "bold", marginBottom: 5 },
  picker: { marginBottom: 20 },
  button: { backgroundColor: "#007bff", padding: 15, borderRadius: 8 },
  buttonText: { color: "#fff", textAlign: "center", fontWeight: "bold" },
});
