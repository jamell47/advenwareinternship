import { internshipApiClient } from "../services/internshipApiClient";
import { internshipAuthStorage } from "../storage/auth";

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  firstName: string;
  middleName?: string;
  lastName: string;
  phoneNumber: string;
  email: string;
  dateOfBirth: string;
  nationality: string;
  idNumber: string;
  idType: string;
  institution: string;
  course: string;
  password: string;
  confirmPassword: string;
  termsAccepted: boolean;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

class AuthService {
  async login(credentials: LoginCredentials): Promise<AuthTokens & { user: any }> {
    const response = await internshipApiClient.post("/auth/login", credentials);
    const { accessToken, refreshToken, user } = response.data.data;
    await internshipAuthStorage.setToken(accessToken);
    await internshipAuthStorage.setUser(user);
    return { accessToken, refreshToken, user };
  }

  async register(data: RegisterData): Promise<AuthTokens & { user: any }> {
    try {
      const body = { ...data };
      delete body.confirmPassword;
      const response = await internshipApiClient.post("/auth/register", body);
      const { accessToken, refreshToken, user } = response.data.data;
      await internshipAuthStorage.setToken(accessToken);
      await internshipAuthStorage.setUser(user);
      return { accessToken, refreshToken, user };
    } catch (error: any) {
      throw error;
    }
  }

  async logout(): Promise<void> {
    try {
      const token = await internshipAuthStorage.getToken();
      if (token) {
        await internshipApiClient.post("/auth/logout", { refreshToken: token });
      }
    } catch {
      // ignore
    }
    await internshipAuthStorage.clearAll();
  }

  async getMe(): Promise<any> {
    const response = await internshipApiClient.get("/auth/me");
    return response.data.data;
  }

  async getToken(): Promise<string | null> {
    return internshipAuthStorage.getToken();
  }

  async getUser(): Promise<any | null> {
    return internshipAuthStorage.getUser();
  }

  async clearStorage(): Promise<void> {
    await internshipAuthStorage.clearAll();
  }
}

export const internshipAuthService = new AuthService();
