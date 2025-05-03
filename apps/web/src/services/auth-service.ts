import type { ZSignInSchema, ZSignUpSchema } from '@/contracts/auth';
import { axiosClient } from '@/lib/axiosClient';
import { handleAxiosError } from '@/utils/axios-error';
import type { User } from 'better-auth';
import type { z } from 'zod';

export type SignUpResponse = {
  success: boolean;
  message: string;
  data?: {
    user: User;
    token: string;
  };
  errors?: Record<string, string[]>;
};

export type SignInResponse = {
  success: boolean;
  message: string;
  data?: {
    user: User;
    token: string;
  };
  errors?: Record<string, string[]>;
};

export type ForgotPasswordResponse = {
  success: boolean;
  message: string;
};

export type ResetPasswordResponse = {
  success: boolean;
  message: string;
};

export type SignUpData = z.infer<typeof ZSignUpSchema>;
export type SignInData = z.infer<typeof ZSignInSchema> & {
  rememberMe?: boolean;
};

export const authService = {
  /**
   * Register a new user with email and password
   */
  signUp: async (data: SignUpData) => {
    try {
      const response = await axiosClient.post<SignUpResponse>('/auth/register', data);
      return response.data;
    } catch (error) {
      const errorMessage = handleAxiosError(error);
      throw new Error(errorMessage);
    }
  },

  /**
   * Authenticate a user with email and password
   */
  signIn: async (data: SignInData) => {
    try {
      const response = await axiosClient.post<SignInResponse>('/auth/login', data);
      return response.data;
    } catch (error) {
      const errorMessage = handleAxiosError(error);
      throw new Error(errorMessage);
    }
  },

  /**
   * Request a password reset link for a user
   */
  forgotPassword: async (data: { email: string }) => {
    try {
      const response = await axiosClient.post<ForgotPasswordResponse>(
        '/auth/forgot-password',
        data,
      );
      return response.data;
    } catch (error) {
      const errorMessage = handleAxiosError(error);
      throw new Error(errorMessage);
    }
  },

  /**
   * Reset password using token from email
   */
  resetPassword: async (data: { token: string; password: string }) => {
    try {
      const response = await axiosClient.post<ResetPasswordResponse>('/auth/reset-password', data);
      return response.data;
    } catch (error) {
      const errorMessage = handleAxiosError(error);
      throw new Error(errorMessage);
    }
  },
};
