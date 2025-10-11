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
import { cn } from "@billiq/ui/lib/utils";
import {
  AlertCircle,
  BadgeCheck,
  Bell,
  ChevronsUpDown,
  CreditCard,
  Crown,
  LogOut,
  RefreshCw,
  Settings,
  Sparkles,
  User,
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
        <SidebarMenuButton
          size="lg"
          disabled
          className={cn(
            "h-16 p-2 rounded-2xl transition-all duration-300 opacity-60",
            "bg-sidebar-accent/5 border border-sidebar-border/20",
          )}
          aria-label="User profile loading"
        >
          <div className="flex items-center gap-3 w-full">
            <Skeleton className="h-10 w-10 rounded-xl ring-2 ring-sidebar-border/10" />
            <div className="flex-1 space-y-1">
              <Skeleton className="h-4 w-28 rounded-md" />
              <Skeleton className="h-3 w-36 rounded-md" />
            </div>
            <ChevronsUpDown className="h-4 w-4 text-muted-foreground/30" aria-hidden="true" />
          </div>
        </SidebarMenuButton>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}

function NavUserError({ onRetry }: { onRetry: () => void }): JSX.Element {
  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <SidebarMenuButton
          size="lg"
          className={cn(
            "h-16 p-2 rounded-2xl transition-all duration-300",
            "bg-destructive/5 border border-destructive/30 text-destructive",
          )}
          aria-label="Error loading user profile"
          role="alert"
        >
          <div className="flex items-center gap-3 w-full">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-destructive/15 ring-2 ring-destructive/20">
              <AlertCircle className="h-4 w-4" aria-hidden="true" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="truncate font-medium text-sm">Error loading user</div>
              <Button
                variant="ghost"
                size="sm"
                className={cn(
                  "h-auto p-0 text-xs text-muted-foreground hover:text-foreground",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-1",
                )}
                onClick={onRetry}
                aria-label="Retry loading user profile"
              >
                <RefreshCw className="mr-1 h-3 w-3" aria-hidden="true" />
                Retry
              </Button>
            </div>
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

  const menuItems = [
    { icon: Sparkles, label: "Upgrade to Pro", description: "Unlock premium features" },
    { icon: User, label: "Profile", description: "Manage your account" },
    { icon: CreditCard, label: "Billing", description: "Manage subscription" },
    { icon: Settings, label: "Settings", description: "App preferences" },
    { icon: Bell, label: "Notifications", description: "Manage alerts" },
  ];

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton
              size="lg"
              className={cn(
                "relative h-16 p-2 rounded-2xl transition-all duration-300 group",
                "bg-sidebar-accent/5 border border-sidebar-border/30",
                "hover:bg-sidebar-accent/10 hover:border-sidebar-border/50",
                "hover:shadow-lg hover:shadow-sidebar-accent/5",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
                "data-[state=open]:bg-sidebar-accent/15 data-[state=open]:border-primary/30",
                "data-[state=open]:shadow-lg data-[state=open]:shadow-primary/10",
              )}
              disabled={isSignOutPending || isTransitioning}
              aria-label={`User menu for ${user.name}`}
              aria-expanded={false}
            >
              <div className="flex items-center gap-3 w-full">
                <div className="relative">
                  <UserAvatar
                    user={user}
                    className="h-10 w-10 rounded-xl ring-2 ring-sidebar-border/20 group-hover:ring-primary/30 transition-all duration-300"
                  />
                  <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 rounded-full border-2 border-background" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="truncate font-medium text-sm text-sidebar-foreground group-hover:text-primary transition-colors duration-300">
                    {user.name}
                  </div>
                  <div className="truncate text-xs text-muted-foreground/70">{user.email}</div>
                </div>
                <div className="flex-shrink-0">
                  <ChevronsUpDown
                    className="h-4 w-4 text-muted-foreground/50 group-hover:text-primary/70 group-data-[state=open]:rotate-180 transition-all duration-300"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </SidebarMenuButton>
          </DropdownMenuTrigger>

          <DropdownMenuContent
            className={cn(
              "w-[--radix-dropdown-menu-trigger-width] min-w-64 rounded-xl border shadow-xl",
              "bg-background/95 backdrop-blur-sm border-border/50",
            )}
            side={isMobile ? "bottom" : "right"}
            align="end"
            sideOffset={8}
            aria-label="User account menu"
          >
            <DropdownMenuLabel className="p-0 font-normal">
              <div
                className={cn(
                  "flex items-center gap-3 px-3 py-3 text-left text-sm",
                  "border-b border-border/50",
                )}
              >
                <div className="relative p-0.5 rounded-xl bg-primary/10">
                  <UserAvatar user={user} className="h-10 w-10 rounded-xl" />
                </div>
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate font-semibold">{user.name}</span>
                  <span className="truncate text-xs text-muted-foreground">{user.email}</span>
                </div>
              </div>
            </DropdownMenuLabel>
            <div className="py-1">
              {menuItems.map((item) => (
                <DropdownMenuItem
                  key={item.label}
                  className={cn(
                    "cursor-pointer mx-2 px-3 py-2.5 rounded-lg transition-all duration-200",
                    "hover:bg-gradient-to-r hover:from-sidebar-accent/80 hover:to-sidebar-accent/60",
                    "hover:shadow-sm focus:bg-sidebar-accent focus:text-sidebar-accent-foreground",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-1",
                  )}
                  disabled={isSignOutPending || isTransitioning}
                  aria-label={`${item.label}: ${item.description}`}
                >
                  <div className="flex items-center gap-3 w-full">
                    <div className="p-1.5 rounded-md bg-sidebar-accent/20 hover:bg-sidebar-accent/30 transition-colors duration-200">
                      <item.icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="flex-1">
                      <div className="font-medium text-sm">{item.label}</div>
                      <div className="text-xs text-muted-foreground">{item.description}</div>
                    </div>
                  </div>
                </DropdownMenuItem>
              ))}
            </div>

            <div className="border-t border-border/50 mt-1 pt-1">
              <DropdownMenuItem
                className={cn(
                  "cursor-pointer mx-2 px-3 py-2.5 rounded-lg transition-all duration-200",
                  "hover:bg-gradient-to-r hover:from-destructive/15 hover:to-destructive/10",
                  "hover:text-destructive hover:shadow-sm",
                  "focus:bg-destructive/15 focus:text-destructive",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-destructive/50 focus-visible:ring-offset-1",
                )}
                onClick={handleLogout}
                disabled={isSignOutPending || isTransitioning}
                aria-label={
                  isSignOutPending || isTransitioning
                    ? "Signing out..."
                    : "Sign out of your account"
                }
              >
                <div className="flex items-center gap-3 w-full">
                  <div className="p-1.5 rounded-md bg-destructive/10 hover:bg-destructive/20 transition-colors duration-200">
                    {isSignOutPending || isTransitioning ? (
                      <div
                        className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"
                        aria-hidden="true"
                      />
                    ) : (
                      <LogOut className="h-4 w-4" aria-hidden="true" />
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="font-medium text-sm">
                      {isSignOutPending || isTransitioning ? "Signing out..." : "Sign out"}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {isSignOutPending || isTransitioning ? "Please wait" : "End your session"}
                    </div>
                  </div>
                </div>
              </DropdownMenuItem>
            </div>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
