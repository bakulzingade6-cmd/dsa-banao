// hooks/useAuthViewModel.ts
import { useState } from "react";
import { AuthModel, LoginCredentials, RegisterCredentials, User } from "../services/authService";
import { useRouter } from "next/navigation";

export const useAuthViewModel = () => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const authenticate = async (credentials: LoginCredentials) => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await AuthModel.login(credentials);
      
      // Save the token
      localStorage.setItem("algoquest_token", data.token);
      if (data.user) {
         localStorage.setItem("algoquest_user", JSON.stringify(data.user));
         setUser(data.user);
      }
      
      // SUCCESSFUL LOGIN: Redirect to Onboarding Step 1
      router.push("/step_1");
      
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Failed to connect to the server.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (credentials: RegisterCredentials) => {
    setIsLoading(true);
    setError(null);
    try {
      await AuthModel.register(credentials);
      
      // SUCCESSFUL SIGNUP: Do NOT save token. Redirect to Login to await email verification.
      // You can pass a query parameter to show a success toast on the login page!
      router.push("/login?verified=pending"); 
      
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Registration failed.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem("algoquest_token");
    localStorage.removeItem("algoquest_user");
    setUser(null);
    router.push("/login");
  };

  return {
    user,
    isLoading,
    error,
    authenticate,
    register,
    logout,
  };
};