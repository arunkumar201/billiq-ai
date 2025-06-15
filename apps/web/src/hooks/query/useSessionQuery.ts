"use client";
import { authClient } from "@/lib/auth-client";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

export const useSessionQuery = () => {
  return useQuery({
    queryKey: ["session"],
    queryFn: async () => {
      const session = await authClient.getSession({
        fetchOptions: {
          onSuccess: (data) => {
            // console.log(data)
          },
          onError: (error) => {
            // toast.success(error?.error?.message || "User is not logged in");
          },
        },
        query: {
          disableCookieCache: true,
        },
      });
      return session;
    },
    staleTime: 1000 * 5,
    experimental_prefetchInRender: true,
    refetchOnWindowFocus: true,
    refetchOnMount: true,
    refetchIntervalInBackground: true,
  });
};

//use singOut
export const useSignOutMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      await authClient.signOut({
        fetchOptions: {
          onSuccess: async (data) => {
            await queryClient.invalidateQueries({
              queryKey: ["session"],
            });
            toast.success("User signed out successfully");
          },
          onError: (error) => {
            toast.success(error?.error?.message || "User is not logged in");
          },
        },
        query: {
          disableCookieCache: true,
        },
      });
    },
  });
};
