import { type SignUpData, authService } from '@/services';
import { useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';

export type SignUpError = {
  message: string;
  errors?: Record<string, string[]>;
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
          error instanceof Error ? error.message : 'An unexpected error occurred during sign-up.',
        );
      }
    },
    onError: (error) => {
      toast.error(error.message);
    },
    onSuccess: (data) => {
      console.log(`User created successfully: ${data?.user.email}`);
      toast.success('User created successfully');
    },
  });
};
