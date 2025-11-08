import React, { createContext, useContext, useState, useEffect } from "react";
import { Platform } from "react-native";
import * as SecureStore from "expo-secure-store";
import api from "../src/services/api";

const AuthContext = createContext();

async function saveToStore(key, value) {
  if (Platform.OS !== "web") await SecureStore.setItemAsync(key, value);
  else localStorage.setItem(key, value);
}

async function getFromStore(key) {
  if (Platform.OS !== "web") return await SecureStore.getItemAsync(key);
  else return localStorage.getItem(key);
}

async function deleteFromStore(key) {
  if (Platform.OS !== "web") await SecureStore.deleteItemAsync(key);
  else localStorage.removeItem(key);
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadUser = async () => {
      try {
        const storedUser = await getFromStore("user");
        if (storedUser) setUser(JSON.parse(storedUser));
      } catch (err) {
        console.log("Error loading user:", err);
      } finally {
        setLoading(false);
      }
    };
    loadUser();
  }, []);

  const login = async (email, password) => {
    const res = await api.post("/auth/login", { email, password });
    console.log(res.data)
    const userData = res.data;
    const token = res.data.token;

    await saveToStore("user", JSON.stringify(userData));
    await saveToStore("userToken", token);
    setUser(userData);
  };

  const logout = async () => {
    await deleteFromStore("user");
    await deleteFromStore("userToken");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
