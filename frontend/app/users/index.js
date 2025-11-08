import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Alert, Platform, SafeAreaView } from "react-native";
import api from "../../src/services/api";
import { useRouter } from "expo-router";
import { useAuth } from "../../context/AuthContext";

export default function UsersList() {
  const [users, setUsers] = useState([]);
  const { user } = useAuth();
  const router = useRouter();

  const fetchUsers = async () => {
    try {
      const res = await api.get("/users");
      setUsers(res.data);
    } catch (err) {
      Alert.alert("Error", err.response?.data?.msg || "Failed to fetch users");
    }
  };

  useEffect(() => {
    if (!user) return; 
    if (user?.role !== "Admin") router.replace("/dashboard");
    else fetchUsers();
  }, [user]);

const handleDelete = async (id) => {
  const confirmDelete = async () => {
    try {
      await api.delete(`/users/${id}`);
      fetchUsers();
    } catch (err) {
      if (Platform.OS === "web") {
        alert(err.response?.data?.msg || "Delete failed");
      } else {
        Alert.alert("Error", err.response?.data?.msg || "Delete failed");
      }
    }
  };

  if (Platform.OS === "web") {
    // Use browser confirm on web
    const confirmed = window.confirm("Are you sure you want to delete this user?");
    if (confirmed) {
      await confirmDelete();
    }
  } else {
    // Use React Native Alert on mobile
    Alert.alert(
      "Confirm Delete",
      "Are you sure you want to delete this user?",
      [
        { text: "Cancel", style: "cancel" },
        { text: "Delete", style: "destructive", onPress: confirmDelete }
      ]
    );
  }
};

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#8f8080ff" }}>
    <View style={styles.container}>

      {/* Add User Button */}
      <TouchableOpacity style={styles.addBtn} onPress={() => router.push("/users/add")}>
        <Text style={styles.buttonText}>+ Add User</Text>
      </TouchableOpacity>

      <ScrollView contentContainerStyle={{ paddingBottom: 20 }}>
        {users.length === 0 && (
          <Text style={styles.noUsersText}>No users found.</Text>
        )}

        {users.map((u) => (
          <View key={u._id} style={styles.userCard}>
            <View style={styles.userInfo}>
              <Text style={styles.userName}>{u.name}</Text>
              <Text style={styles.userRole}>{u.role}</Text>
            </View>

            <View style={styles.actionBtns}>
              <TouchableOpacity 
                style={styles.editBtn} 
                onPress={() => router.push(`/users/edit/${u._id}`)}
              >
                <Text style={styles.actionText}>Edit</Text>
              </TouchableOpacity>

              <TouchableOpacity 
                style={styles.deleteBtn} 
                onPress={() => handleDelete(u._id)}
              >
                <Text style={styles.actionText}>Delete</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </ScrollView>
       {/* Back Button */}
      <TouchableOpacity style={styles.backBtn} onPress={() => router.push("/dashboard")}>
        <Text style={styles.backText}>← Back</Text>
      </TouchableOpacity>
    </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#8f8080ff" },
  
  backBtn: { 
    padding: 8, 
    marginBottom: 15, 
    alignSelf: "flex-start", 
    backgroundColor: "#e0e0e0", 
    borderRadius: 6 
  },
  backText: { fontSize: 16 },

  addBtn: { backgroundColor: "#28a745", padding: 14, borderRadius: 10, marginBottom: 15 },
  buttonText: { color: "#fff", textAlign: "center", fontWeight: "bold", fontSize: 16 },

  noUsersText: { textAlign: "center", marginTop: 30, fontSize: 16, color: "#666" },

  userCard: { 
    backgroundColor: "#fff", 
    padding: 15, 
    borderRadius: 12, 
    marginBottom: 12, 
    shadowColor: "#000", 
    shadowOffset: { width: 0, height: 2 }, 
    shadowOpacity: 0.1, 
    shadowRadius: 4, 
    elevation: 3,
  },
  userInfo: { marginBottom: 10 },
  userName: { fontSize: 18, fontWeight: "600", color: "#333" },
  userRole: { fontSize: 14, color: "#888", marginTop: 2 },

  actionBtns: { flexDirection: "row", justifyContent: "flex-end" },
  editBtn: { backgroundColor: "#ffc107", padding: 8, borderRadius: 6, marginRight: 8 },
  deleteBtn: { backgroundColor: "#dc3545", padding: 8, borderRadius: 6 },
  actionText: { color: "#fff", fontWeight: "bold" }
});
