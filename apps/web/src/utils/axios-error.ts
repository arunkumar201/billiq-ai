import { AxiosError } from 'axios';

// biome-ignore lint/suspicious/noExplicitAny: <explanation>
export const handleAxiosError = (error: any): string => {
  if (error instanceof AxiosError) {
    const errorMessage = error.response?.data.message || error.message;
    return errorMessage;
  }
  if (error instanceof Error) {
    return error.message;
  }
  return error.message || 'An unknown error occurred';
};
