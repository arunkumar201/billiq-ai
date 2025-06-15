"use client";

import { useSignOutMutation } from "@/hooks/query/useSessionQuery";
import { Button } from "@billiq/ui/components/ui/button";
import { LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import { useTransition } from "react";

export function UserProfile() {
  const [isPending, startTransition] = useTransition();
  const { mutateAsync, isPending: isSignOutPending } = useSignOutMutation();
  const router = useRouter();

  const handleSignOut = async () => {
    startTransition(async () => {
      try {
        await mutateAsync();
        router.replace("/auth/sign-in");
      } catch (error) {
        console.error("Sign out error:", error);
      }
    });
  };

  return (
    <Button
      onClick={handleSignOut}
      className="w-full transition-all duration-200"
      disabled={isSignOutPending || isPending}
    >
      {isSignOutPending || isPending ? "Processing..." : "Sign Out"}
      <LogOut className="ml-2 h-4 w-4" />
    </Button>
  );
}
