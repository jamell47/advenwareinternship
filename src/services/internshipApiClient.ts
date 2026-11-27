import { Platform } from "react-native";
import * as Constants from "expo-constants";
import axios, { AxiosInstance, InternalAxiosRequestConfig } from "axios";

const EXPO_PUBLIC_API_URL =
  Constants.expoConfig?.extra?.apiUrl ??
  process.env.EXPO_PUBLIC_API_URL ??
  "https://advenwareacl.onrender.com/api/v1";

export const API_BASE_URL = EXPO_PUBLIC_API_URL.replace(/\/+$/, "");

export const internshipApiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: { "Content-Type": "application/json", Accept: "application/json" },
});

export function attachInternshipAuthToken(token: string | null) {
  if (token) {
    internshipApiClient.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  } else {
    delete internshipApiClient.defaults.headers.common["Authorization"];
  }
}

internshipApiClient.interceptors.response.use(
  (response) => response,
  (error) => Promise.reject(error)
);

export function getApiBaseUrl(): string {
  return API_BASE_URL;
}

export function isApiConfigured(): boolean {
  return !!API_BASE_URL;
}
