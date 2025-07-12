"use client";

import {
  useIsSigningOut,
  useSessionQuery,
  useSignOutMutation,
} from "@/hooks/query/useSessionQuery";
import { Avatar, AvatarFallback, AvatarImage } from "@billiq/ui/components/ui/avatar";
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
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@billiq/ui/components/ui/sidebar";
import { Skeleton } from "@billiq/ui/components/ui/skeleton";
import {
  AlertCircle,
  BadgeCheck,
  Bell,
  ChevronsUpDown,
  CreditCard,
  LogOut,
  RefreshCw,
  Sparkles,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { type JSX, useCallback, useState, useTransition } from "react";

/**
 * Returns the initials for a user, falling back to "CN" if not available.
 * @param name The user's name.
 */
function getUserInitials(name?: string | null): string {
  if (!name) return "CN";
  // biome-ignore lint/suspicious/noExplicitAny: <explanation>
  const parts: any = name.split(" ").filter(Boolean);
  if (parts.length === 0) return "CN";
  if (parts.length === 1) return parts[0][0]?.toUpperCase() ?? "CN";
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

interface UserData {
  name: string;
  email: string;
  image?: string;
}

function NavUserSkeleton(): JSX.Element {
  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <SidebarMenuButton size="lg" disabled>
          <Skeleton className="h-8 w-8 rounded-lg" />
          <div className="grid flex-1 text-left text-sm leading-tight gap-1">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-3 w-32" />
          </div>
          <ChevronsUpDown className="ml-auto size-4 text-muted-foreground" />
        </SidebarMenuButton>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}

function NavUserError({ onRetry }: { onRetry: () => void }): JSX.Element {
  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <SidebarMenuButton size="lg" className="text-destructive">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-destructive/10">
            <AlertCircle className="h-4 w-4" />
          </div>
          <div className="grid flex-1 text-left text-sm leading-tight">
            <span className="truncate font-medium">Error loading user</span>
            <Button
              variant="ghost"
              size="sm"
              className="h-auto p-0 text-xs text-muted-foreground hover:text-foreground"
              onClick={onRetry}
            >
              <RefreshCw className="mr-1 h-3 w-3" />
              Retry
            </Button>
          </div>
        </SidebarMenuButton>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}

function UserAvatar({
  user,
  className = "h-8 w-8 rounded-lg",
}: {
  user: UserData;
  className?: string;
}): JSX.Element {
  const [imageError, setImageError] = useState(false);
  const userInitials = getUserInitials(user.name);

  const handleImageError = useCallback(() => {
    setImageError(true);
  }, []);

  return (
    <Avatar className={className}>
      {user.image && !imageError ? (
        <AvatarImage src={user.image} alt={user.name} onError={handleImageError} />
      ) : null}
      <AvatarFallback className="rounded-lg bg-primary/10 text-primary font-medium">
        {userInitials}
      </AvatarFallback>
    </Avatar>
  );
}

export function NavUser(): JSX.Element {
  const { isMobile } = useSidebar();
  const { data, isPending: isSessionPending, error, refetch } = useSessionQuery();
  const isSignOutPendingGlobally = useIsSigningOut();

  const { mutateAsync, isPending: isSignOutPending } = useSignOutMutation();

  const [isTransitioning, startTransition] = useTransition();

  const router = useRouter();

  const handleRetry = useCallback((): void => {
    refetch?.();
  }, [refetch]);

  const handleLogout = useCallback((): void => {
    startTransition(async () => {
      try {
        await mutateAsync();
        router.replace("/auth/sign-in");
      } catch (err) {
        console.error("Sign out error:", err);
      }
    });
  }, [mutateAsync, router]);

  if (isSessionPending || isSignOutPendingGlobally || !data?.data?.user) {
    return <NavUserSkeleton />;
  }

  //   if (error && !isSignOutPending && !isTransitioning) {
  //     return <NavUserError onRetry={handleRetry} />;
  //   }

  if (!data?.data?.user && !isSignOutPending && !isTransitioning) {
    return <NavUserError onRetry={handleRetry} />;
  }

  if (
    (!data?.data?.user || isSignOutPending || isTransitioning) &&
    (isSignOutPending || isTransitioning)
  ) {
    return <NavUserSkeleton />;
  }

  const user: UserData = {
    name: data?.data?.user?.name || "Unknown User",
    email: data?.data?.user?.email || "No email",
    image: typeof data?.data?.user?.image === "string" ? data.data.user.image : undefined,
  };

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton
              size="lg"
              className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground hover:bg-sidebar-accent/50 transition-colors"
              disabled={isSignOutPending || isTransitioning}
            >
              <UserAvatar user={user} />
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-medium">{user.name}</span>
                <span className="truncate text-xs text-muted-foreground">{user.email}</span>
              </div>
              <ChevronsUpDown className="ml-auto size-4 text-muted-foreground" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className="w-[--radix-dropdown-menu-trigger-width] min-w-56 rounded-lg border shadow-lg"
            side={isMobile ? "bottom" : "right"}
            align="end"
            sideOffset={4}
          >
            <DropdownMenuLabel className="p-0 font-normal">
              <div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
                <UserAvatar user={user} />
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate font-medium">{user.name}</span>
                  <div className="flex w-full">
                    <span className="truncate text-xs text-muted-foreground">{user.email}</span>
                  </div>
                </div>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem
                className="cursor-pointer hover:bg-accent"
                disabled={isSignOutPending || isTransitioning}
              >
                <Sparkles className="h-4 w-4 text-primary" />
                Upgrade to Pro
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem
                className="cursor-pointer hover:bg-accent"
                disabled={isSignOutPending || isTransitioning}
              >
                <BadgeCheck className="h-4 w-4" />
                Account
              </DropdownMenuItem>
              <DropdownMenuItem
                className="cursor-pointer hover:bg-accent"
                disabled={isSignOutPending || isTransitioning}
              >
                <CreditCard className="h-4 w-4" />
                Billing
              </DropdownMenuItem>
              <DropdownMenuItem
                className="cursor-pointer hover:bg-accent"
                disabled={isSignOutPending || isTransitioning}
              >
                <Bell className="h-4 w-4" />
                Notifications
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              className="cursor-pointer hover:bg-destructive hover:text-destructive-foreground focus:bg-destructive focus:text-destructive-foreground"
              onClick={handleLogout}
              disabled={isSignOutPending || isTransitioning}
            >
              {isSignOutPending || isTransitioning ? (
                <>
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                  Signing out...
                </>
              ) : (
                <>
                  <LogOut className="h-4 w-4" />
                  Log out
                </>
              )}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
