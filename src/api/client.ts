import { Platform } from 'react-native';
import * as Constants from 'expo-constants';
import axios, { AxiosInstance, InternalAxiosRequestConfig } from 'axios';

const EXPO_PUBLIC_API_URL =
  Constants.expoConfig?.extra?.apiUrl ??
  process.env.EXPO_PUBLIC_API_URL ??
  '';

if (!EXPO_PUBLIC_API_URL) {
  console.warn(
    '[api/config] EXPO_PUBLIC_API_URL is not set. Update .env and app.json extra.apiUrl.'
  );
}

export const API_BASE_URL = EXPO_PUBLIC_API_URL.replace(/\/+$/, '');

export const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

export function attachAuthToken(token: string | null) {
  if (token) {
    apiClient.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  } else {
    delete apiClient.defaults.headers.common['Authorization'];
  }
}

apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => config,
  (error) => Promise.reject(error)
);

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Future: route to login once authentication exists.
    }
    return Promise.reject(error);
  }
);

export function getApiBaseUrl(): string {
  return API_BASE_URL;
}

export function isApiConfigured(): boolean {
  if (!API_BASE_URL) {
    return false;
  }
  if (Platform.OS === 'android' && API_BASE_URL.includes('localhost')) {
    // Android emulator commonly requires 10.0.2.2 for host localhost.
  }
  return true;
}
