"use client";

import { authClient } from "@/lib/auth-client";
import { Button } from "@billiq/ui/components/ui/button";
import { LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import { useTransition } from "react";

export function UserProfile() {
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const handleSignOut = async () => {
    startTransition(async () => {
      try {
        await authClient.signOut({
          fetchOptions: {
            onSuccess: () => {
              router.replace("/auth/sign-in");
            },
          },
        });
      } catch (error) {
        console.error("Sign out error:", error);
      }
    });
  };

  return (
    <Button
      onClick={handleSignOut}
      className="w-full transition-all duration-200"
      disabled={isPending}
    >
      {isPending ? "Processing..." : "Sign Out"}
      <LogOut className="ml-2 h-4 w-4" />
    </Button>
  );
}
