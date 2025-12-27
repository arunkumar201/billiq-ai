"use client";

import { useSessionQuery, useSignOutMutation } from "@/hooks/query/useSessionQuery";
import { useReducedMotion } from "@/lib/hooks/use-reduced-motion";
import { dropdownVariants } from "@/lib/motion-variants";
import { Button } from "@billiq/ui/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@billiq/ui/components/ui/dropdown-menu";
import { Skeleton } from "@billiq/ui/components/ui/skeleton";
import { cn } from "@billiq/ui/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import { Bell, CreditCard, HelpCircle, LogOut, Settings, Sparkles, User } from "lucide-react";
import Link from "next/link";
import { useCallback } from "react";
import { UserAvatar } from "./user-avatar";

interface UserDropdownProps {
  align?: "start" | "center" | "end";
  side?: "top" | "right" | "bottom" | "left";
}

export function UserDropdown({ align = "end", side = "bottom" }: UserDropdownProps) {
  const { data: session, isPending, isError } = useSessionQuery();
  const { mutate: signOut, isPending: isSigningOut } = useSignOutMutation();
  const prefersReducedMotion = useReducedMotion();

  const user = session?.data?.user;

  const handleSignOut = useCallback(() => {
    signOut();
  }, [signOut]);

  // Loading state
  if (isPending) {
    return (
      <div className="flex items-center gap-2">
        <Skeleton className="h-8 w-8 rounded-full" />
      </div>
    );
  }

  // Error state or no user
  if (isError || !user) {
    return (
      <Button variant="ghost" size="sm" asChild>
        <Link href="/auth/sign-in">Sign in</Link>
      </Button>
    );
  }

  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          className={cn(
            "relative flex items-center justify-center rounded-full",
            "ring-2 ring-transparent transition-all duration-200",
            "hover:ring-primary/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
          )}
          aria-label="Open user menu"
        >
          <UserAvatar
            name={user.name}
            email={user.email}
            image={user.image}
            size="md"
            showStatus
            status="online"
          />
        </button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align={align}
        side={side}
        sideOffset={12}
        className={cn(
          "w-72 rounded-xl border-2 p-0 !z-[9999]",
          "!bg-background backdrop-blur-2xl",
          "shadow-[0_8px_30px_rgb(0,0,0,0.12)]",
          "dark:shadow-[0_8px_30px_rgb(0,0,0,0.5)]",
          "dark:border-border/50",
        )}
      >
        <AnimatePresence mode="wait">
          <motion.div
            variants={!prefersReducedMotion ? dropdownVariants : undefined}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="h-full"
          >
            {/* User info header */}
            <div className="border-b px-4 py-3">
              <div className="flex items-center gap-3">
                <UserAvatar
                  name={user.name}
                  email={user.email}
                  image={user.image}
                  size="xl"
                  showStatus
                  status="online"
                />
                <div className="flex-1 overflow-hidden">
                  <p className="truncate font-semibold text-foreground">{user.name || "User"}</p>
                  <p className="truncate text-sm text-muted-foreground">{user.email}</p>
                </div>
              </div>
            </div>

            {/* Upgrade banner */}
            <div className="border-b px-2 py-2">
              <Link
                href="/dashboard/settings/billing"
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2.5",
                  "bg-gradient-to-r from-primary/10 to-primary/5",
                  "transition-colors hover:from-primary/15 hover:to-primary/10",
                )}
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/20">
                  <Sparkles className="h-4 w-4 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">Upgrade to Pro</p>
                  <p className="text-xs text-muted-foreground">Unlock all features</p>
                </div>
              </Link>
            </div>

            {/* Menu items */}
            <DropdownMenuGroup className="p-2">
              <DropdownMenuItem asChild>
                <Link
                  href="/dashboard/settings"
                  className="flex items-center gap-3 rounded-lg px-3 py-2.5"
                >
                  <User className="h-4 w-4 text-muted-foreground" />
                  <span>Profile</span>
                </Link>
              </DropdownMenuItem>

              <DropdownMenuItem asChild>
                <Link
                  href="/dashboard/settings/billing"
                  className="flex items-center gap-3 rounded-lg px-3 py-2.5"
                >
                  <CreditCard className="h-4 w-4 text-muted-foreground" />
                  <span>Billing</span>
                </Link>
              </DropdownMenuItem>

              <DropdownMenuItem asChild>
                <Link
                  href="/dashboard/settings"
                  className="flex items-center gap-3 rounded-lg px-3 py-2.5"
                >
                  <Settings className="h-4 w-4 text-muted-foreground" />
                  <span>Settings</span>
                </Link>
              </DropdownMenuItem>

              <DropdownMenuItem asChild>
                <Link
                  href="/dashboard/notifications"
                  className="flex items-center gap-3 rounded-lg px-3 py-2.5"
                >
                  <Bell className="h-4 w-4 text-muted-foreground" />
                  <span>Notifications</span>
                </Link>
              </DropdownMenuItem>
            </DropdownMenuGroup>

            <DropdownMenuSeparator className="my-0" />

            <DropdownMenuGroup className="p-2">
              <DropdownMenuItem asChild>
                <Link href="/help" className="flex items-center gap-3 rounded-lg px-3 py-2.5">
                  <HelpCircle className="h-4 w-4 text-muted-foreground" />
                  <span>Help & Support</span>
                </Link>
              </DropdownMenuItem>
            </DropdownMenuGroup>

            <DropdownMenuSeparator className="my-0" />

            {/* Sign out */}
            <div className="p-2">
              <DropdownMenuItem
                onClick={handleSignOut}
                disabled={isSigningOut}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2.5",
                  "text-destructive focus:bg-destructive/10 focus:text-destructive",
                )}
              >
                <LogOut className="h-4 w-4" />
                <span>{isSigningOut ? "Signing out..." : "Sign out"}</span>
              </DropdownMenuItem>
            </div>
          </motion.div>
        </AnimatePresence>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
