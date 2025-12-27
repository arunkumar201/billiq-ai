"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@billiq/ui/components/ui/avatar";
import { cn } from "@billiq/ui/lib/utils";

interface UserAvatarProps {
  name?: string | null;
  email?: string | null;
  image?: string | null;
  size?: "sm" | "md" | "lg" | "xl";
  showStatus?: boolean;
  status?: "online" | "away" | "busy" | "offline";
  className?: string;
}

const sizeClasses = {
  sm: "h-6 w-6",
  md: "h-8 w-8",
  lg: "h-10 w-10",
  xl: "h-12 w-12",
};

const statusSizeClasses = {
  sm: "h-1.5 w-1.5",
  md: "h-2 w-2",
  lg: "h-2.5 w-2.5",
  xl: "h-3 w-3",
};

const statusColorClasses = {
  online: "bg-green-500",
  away: "bg-yellow-500",
  busy: "bg-red-500",
  offline: "bg-gray-400",
};

function getInitials(name?: string | null, email?: string | null): string {
  if (name) {
    const parts = name.trim().split(" ");
    const firstPart = parts[0];
    const lastPart = parts[parts.length - 1];
    if (parts.length >= 2 && firstPart && lastPart) {
      return `${firstPart[0]}${lastPart[0]}`.toUpperCase();
    }
    return name.slice(0, 2).toUpperCase();
  }
  if (email) {
    return email.slice(0, 2).toUpperCase();
  }
  return "U";
}

export function UserAvatar({
  name,
  email,
  image,
  size = "md",
  showStatus = false,
  status = "online",
  className,
}: UserAvatarProps) {
  const initials = getInitials(name, email);

  return (
    <div className={cn("relative inline-block", className)}>
      <Avatar className={cn(sizeClasses[size])}>
        {image && (
          <AvatarImage src={image} alt={name || email || "User avatar"} className="object-cover" />
        )}
        <AvatarFallback
          className={cn(
            "bg-primary/10 text-primary font-medium",
            size === "sm" && "text-xs",
            size === "md" && "text-sm",
            size === "lg" && "text-base",
            size === "xl" && "text-lg",
          )}
        >
          {initials}
        </AvatarFallback>
      </Avatar>
      {showStatus && (
        <span
          className={cn(
            "absolute bottom-0 right-0 rounded-full ring-2 ring-background",
            statusSizeClasses[size],
            statusColorClasses[status],
          )}
          aria-label={`Status: ${status}`}
        />
      )}
    </div>
  );
}
