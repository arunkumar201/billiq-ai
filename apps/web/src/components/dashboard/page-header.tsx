import { Button } from "@billiq/ui/components/ui/button";
import { cn } from "@billiq/ui/lib/utils";
import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

interface PageHeaderProps {
  title: string;
  description?: string;
  icon?: LucideIcon;
  action?: {
    label: string;
    onClick: () => void;
    icon?: LucideIcon;
  };
  children?: ReactNode;
  className?: string;
}

export function PageHeader({
  title,
  description,
  icon: Icon,
  action,
  children,
  className,
}: PageHeaderProps) {
  return (
    <div
      className={cn("flex flex-col gap-4 md:flex-row md:items-start md:justify-between", className)}
    >
      <div className="flex-1 space-y-1">
        <div className="flex items-center gap-2">
          {Icon && (
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
              <Icon className="h-5 w-5 text-primary" aria-hidden="true" />
            </div>
          )}
          <h1 className="text-2xl font-bold tracking-tight md:text-3xl">{title}</h1>
        </div>
        {description && <p className="text-sm text-muted-foreground md:text-base">{description}</p>}
      </div>
      <div className="flex items-center gap-2">
        {action && (
          <Button onClick={action.onClick} className="gap-2">
            {action.icon && <action.icon className="h-4 w-4" aria-hidden="true" />}
            <span>{action.label}</span>
          </Button>
        )}
        {children}
      </div>
    </div>
  );
}
