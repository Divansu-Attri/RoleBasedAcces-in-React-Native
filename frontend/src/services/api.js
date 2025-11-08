import axios from "axios";
import * as SecureStore from "expo-secure-store";
import { Platform } from "react-native";

const API_BASE = "http://172.20.10.2:5000/api"; // change to your server IP for mobile

async function getToken() {
  if (Platform.OS !== "web") {
    return await SecureStore.getItemAsync("userToken");
  } else {
    return localStorage.getItem("userToken");
  }
}

const api = axios.create({
   baseURL: API_BASE,
  headers: {
    "Content-Type": "application/json", // must
  },
 });

api.interceptors.request.use(async (config) => {
  const token = await getToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default api;
