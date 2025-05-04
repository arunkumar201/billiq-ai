"use client";

import { authClient } from "@/lib/auth-client";
import { Button } from "@billiq/ui/components/ui/button";
import { LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function UserProfile() {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleSignOut = async () => {
    setIsLoading(true);
    try {
      await authClient.signOut({
        fetchOptions: {
          onSuccess: () => {
            router.push("/auth/sign-in");
          },
        },
      });
    } catch (error) {
      console.error("Sign out error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Button
      onClick={handleSignOut}
      className="w-full transition-all duration-200"
      disabled={isLoading}
    >
      {isLoading ? "Processing..." : "Sign Out"}
      <LogOut className="ml-2 h-4 w-4" />
    </Button>
  );
}
