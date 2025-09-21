"use client";

import { Button } from "@billiq/ui/components/index";
import { cn } from "@billiq/ui/lib/utils";
import { Github } from "lucide-react";

export interface AuthProvidersProps {
  onProviderClick: (providerId: string) => void;
  disabled?: boolean;
}

export function AuthProviders({ onProviderClick, disabled = false }: AuthProvidersProps) {
  return (
    <div className="space-y-4">
      {/* Divider with text */}
      <div className="relative mb-6">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-slate-200 dark:border-slate-700" />
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm px-4 text-slate-500 dark:text-slate-400 font-medium">
            Continue with
          </span>
        </div>
      </div>

      {/* Social login buttons */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {/* GitHub Button */}
        <Button
          type="button"
          variant="outline"
          className={cn(
            "group relative h-12 px-6",
            "bg-white/60 hover:bg-white/90",
            "dark:bg-slate-800/60 dark:hover:bg-slate-800/90",
            "backdrop-blur-sm border border-slate-200/60",
            "dark:border-slate-700/60",
            "rounded-xl shadow-sm hover:shadow-md",
            "transition-all duration-200",
            "hover:scale-[1.02] active:scale-[0.98]",
            "focus:ring-2 focus:ring-slate-500/20 focus:ring-offset-2",
            "dark:focus:ring-slate-400/20",
            "disabled:opacity-60 disabled:cursor-not-allowed",
            "disabled:hover:scale-100",
          )}
          onClick={() => onProviderClick("github")}
          disabled={disabled}
        >
          <div className="flex items-center justify-center gap-3">
            <div
              className={cn(
                "flex h-5 w-5 items-center justify-center",
                "text-slate-700 dark:text-slate-300",
                "group-hover:text-slate-900 dark:group-hover:text-white",
                "transition-colors duration-200",
              )}
            >
              <Github className="h-5 w-5" />
            </div>
            <span
              className={cn(
                "font-medium text-sm",
                "text-slate-700 dark:text-slate-300",
                "group-hover:text-slate-900 dark:group-hover:text-white",
              )}
            >
              GitHub
            </span>
          </div>
          {/* Subtle hover effect */}
          <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-transparent via-slate-100/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 dark:via-slate-700/50" />
        </Button>

        {/* Google Button */}
        <Button
          type="button"
          variant="outline"
          className={cn(
            "group relative h-12 px-6",
            "bg-white/60 hover:bg-white/90",
            "dark:bg-slate-800/60 dark:hover:bg-slate-800/90",
            "backdrop-blur-sm border border-slate-200/60",
            "dark:border-slate-700/60",
            "rounded-xl shadow-sm hover:shadow-md",
            "transition-all duration-200",
            "hover:scale-[1.02] active:scale-[0.98]",
            "focus:ring-2 focus:ring-slate-500/20 focus:ring-offset-2",
            "dark:focus:ring-slate-400/20",
            "disabled:opacity-60 disabled:cursor-not-allowed",
            "disabled:hover:scale-100",
          )}
          onClick={() => onProviderClick("google")}
          disabled={disabled}
        >
          <div className="flex items-center justify-center gap-3">
            <div className="flex h-5 w-5 items-center justify-center">
              <svg className="h-5 w-5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  fill="#4285F4"
                />
                <path
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  fill="#34A853"
                />
                <path
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  fill="#FBBC05"
                />
                <path
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  fill="#EA4335"
                />
              </svg>
            </div>
            <span
              className={cn(
                "font-medium text-sm",
                "text-slate-700 dark:text-slate-300",
                "group-hover:text-slate-900 dark:group-hover:text-white",
              )}
            >
              Google
            </span>
          </div>
          {/* Subtle hover effect */}
          <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-transparent via-slate-100/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 dark:via-slate-700/50" />
        </Button>
      </div>

      {/* Bottom divider */}
      <div className="relative mt-8 mb-6">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-slate-200 dark:border-slate-700" />
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm px-4 text-slate-500 dark:text-slate-400 font-medium">
            Or with email
          </span>
        </div>
      </div>
    </div>
  );
}
