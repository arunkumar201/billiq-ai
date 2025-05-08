import { authService } from "@/services";
import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";

export type SignUpError = {
  message: string;
  errors?: Record<string, string[]>;
};

export type SignUpData = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
  termsAccepted: boolean;
};

export type SignInData = {
  email: string;
  password: string;
  rememberMe?: boolean;
};

/**
 * Hook for user registration
 * Handles loading state and error handling
 */
export const useSignUpMutation = () => {
  return useMutation({
    mutationFn: async (data: SignUpData) => {
      try {
        const response = await authService.signUp(data);
        return response.data;
      } catch (error) {
        throw new Error(
          error instanceof Error ? error.message : "An unexpected error occurred during sign-up.",
        );
      }
    },
    onError: (error) => {
      toast.error(error.message);
    },
    onSuccess: (data) => {
      console.debug(`User created successfully: ${data?.user.email}`);
      toast.success("Please, Check your email for verification");
    },
  });
};

/**
 * Hook for user authentication
 * Handles loading state and error handling
 */
export const useSignInMutation = () => {
  return useMutation({
    mutationFn: async (data: SignInData) => {
      try {
        const response = await authService.signIn(data);
        return response.data;
      } catch (error) {
        throw new Error(
          error instanceof Error ? error.message : "Invalid email or password. Please try again.",
        );
      }
    },
    onError: (error) => {
      toast.error(error.message);
    },
    onSuccess: (data) => {
      console.log(`User signed in successfully: ${data?.user.email}`);
      toast.success("Signed in successfully");
    },
  });
};

/**
 * Hook for requesting a password reset
 * Handles loading state and error handling
 */
export const useForgotPasswordMutation = () => {
  return useMutation({
    mutationFn: async (data: { email: string }) => {
      try {
        const response = await authService.forgotPassword(data);
        return response;
      } catch (error) {
        throw new Error(
          error instanceof Error
            ? error.message
            : "Failed to send password reset link. Please try again.",
        );
      }
    },
    onError: (error) => {
      toast.error(error.message);
    },
    onSuccess: () => {
      toast.success("Password reset link sent to your email");
    },
  });
};

/**
 * Hook for resetting password with token
 * Handles loading state and error handling
 */
export const useResetPasswordMutation = () => {
  return useMutation({
    mutationFn: async (data: { token: string; password: string }) => {
      try {
        const response = await authService.resetPassword(data);
        return response;
      } catch (error) {
        throw new Error(
          error instanceof Error ? error.message : "Failed to reset password. Please try again.",
        );
      }
    },
    onError: (error) => {
      toast.error(error.message);
    },
    onSuccess: () => {
      toast.success("Password reset successfully");
    },
  });
};
