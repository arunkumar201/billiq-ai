"use client";

import { VerificationLoading } from "@/components/auth/verification-loading";
import { VerificationStatus } from "@/components/auth/verification-status";
import { authClient } from "@/lib/auth-client";
import { useEffect, useState, useTransition } from "react";
import { toast } from "react-hot-toast";

export default function MagicLinkSignin({ token }: { token: string }) {
  const [isPending, startTransition] = useTransition();
  const [isLoading, setIsLoading] = useState(true);
  const [isMagicLinkSuccess, setIsMagicLinkSuccess] = useState(true);

  useEffect(() => {
    startTransition(async () => {
      setIsLoading(true);
      try {
        const { data, error } = await authClient.magicLink.verify({
          query: {
            token,
          },
          fetchOptions: {
            redirect: "follow",
          },
        });
        if (!data?.user) {
          toast.error(error?.message ?? "Invalid verification link");
          setIsMagicLinkSuccess(false);
        } else {
          setIsMagicLinkSuccess(true);
        }
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : "An unknown error occurred";
        console.error(errorMessage);
        toast.error(errorMessage);
        setIsMagicLinkSuccess(false);
      } finally {
        setIsLoading(false);
      }
    });
  }, [token]);

  if (isPending || isLoading) {
    return <VerificationLoading />;
  }

  return (
    <VerificationStatus
      status={isMagicLinkSuccess ? "success" : "failed"}
      isPending={isPending || isLoading}
    />
  );
}
