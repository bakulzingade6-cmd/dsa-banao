// services/authService.ts

export interface LoginCredentials {
  email: string;
  password?: string;
  referralCode?: string;
}

// NEW: Interface for Registration
export interface RegisterCredentials {
  userName: string; // Changed from username to userName
  email: string;
  password?: string;
  referralCode?: string;
}

export interface User {
  id: string;
  username: string;
  email: string;
  level: number;
  xp: number;
  tier: "BRONZE" | "SILVER" | "GOLD";
}

export interface AuthResponse {
  token: string;
  user: User;
}

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080/api/v1";

export const AuthModel = {
  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify(credentials),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || "Invalid email or password");
    }

    return response.json();
  },

  // NEW: Register function connecting to your Java backend
 register: async (credentials: RegisterCredentials): Promise<AuthResponse> => {
  const response = await fetch(`${API_BASE_URL}/auth/signUp`, { 
    method: "POST",
    headers: { "Content-Type": "application/json", "Accept": "application/json" },
    body: JSON.stringify(credentials),
  });

  // Get the response as text first to avoid the JSON parse error
  const text = await response.text();
  let data;
  try {
    data = JSON.parse(text);
  } catch (e) {
    // If it's not JSON (like your "Check your Email!!!" string), wrap it in an object
    data = { message: text };
  }

  if (!response.ok) {
    throw new Error(data.message || "Registration failed.");
  }

  return data;
}}