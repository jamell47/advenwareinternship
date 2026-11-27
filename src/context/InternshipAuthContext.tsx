import React, { createContext, useContext, useEffect, useState, ReactNode, useCallback } from "react";
import { internshipAuthService, LoginCredentials, RegisterData } from "../services/internshipAuthService";

interface InternshipAuthContextType {
  user: any | null;
  accessToken: string | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (credentials: LoginCredentials) => Promise<void>;
  register: (data: RegisterData) => Promise<void>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
}

const InternshipAuthContext = createContext<InternshipAuthContextType | undefined>(undefined);

export function InternshipAuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<any | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const isAuthenticated = !!accessToken;

  const refreshUser = useCallback(async () => {
    try {
      const token = await internshipAuthService.getToken();
      if (token) {
        setAccessToken(token);
        const userData = await internshipAuthService.getMe();
        setUser(userData);
      }
    } catch {
      await internshipAuthService.clearStorage();
      setAccessToken(null);
      setUser(null);
    }
  }, []);

  useEffect(() => {
    const loadAuth = async () => {
      try {
        const token = await internshipAuthService.getToken();
        const storedUser = await internshipAuthService.getUser();
        if (token && storedUser) {
          setAccessToken(token);
          setUser(storedUser);
        }
      } catch {
        // ignore
      } finally {
        setIsLoading(false);
      }
    };
    loadAuth();
  }, []);

  const login = async (credentials: LoginCredentials) => {
    const response = await internshipAuthService.login(credentials);
    setAccessToken(response.accessToken);
    setUser(response.user);
  };

  const register = async (data: RegisterData) => {
    const response = await internshipAuthService.register(data);
    setAccessToken(response.accessToken);
    setUser(response.user);
  };

  const logout = async () => {
    await internshipAuthService.logout();
    setAccessToken(null);
    setUser(null);
  };

  return (
    <InternshipAuthContext.Provider
      value={{ user, accessToken, isLoading, isAuthenticated, login, register, logout, refreshUser }}
    >
      {children}
    </InternshipAuthContext.Provider>
  );
}

export function useInternshipAuth() {
  const context = useContext(InternshipAuthContext);
  if (!context) {
    throw new Error("useInternshipAuth must be used within InternshipAuthProvider");
  }
  return context;
}
