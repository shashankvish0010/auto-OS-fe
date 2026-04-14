import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { STATUS_CONFIGS, type StatusType } from "@/lib/types";

// ============================================================
// StatusBadge Component
// Single Responsibility: Display status with consistent styling
// Open/Closed: Extensible via STATUS_CONFIGS without modification
// ============================================================

interface StatusBadgeProps {
  status: StatusType;
  className?: string;
  showDot?: boolean;
}

const variantStyles = {
  success: "bg-success/10 text-success border-success/20 hover:bg-success/20",
  warning: "bg-warning/10 text-warning border-warning/20 hover:bg-warning/20",
  destructive: "bg-destructive/10 text-destructive border-destructive/20 hover:bg-destructive/20",
  secondary: "bg-secondary text-secondary-foreground border-secondary hover:bg-secondary/80",
  default: "bg-primary/10 text-primary border-primary/20 hover:bg-primary/20",
};

export function StatusBadge({ status, className, showDot = true }: StatusBadgeProps) {
  const config = STATUS_CONFIGS[status] || { label: status, variant: "default" as const };
  const variant = config.variant;

  return (
    <Badge
      variant="outline"
      className={cn(
        "gap-1.5 font-medium",
        variantStyles[variant],
        className
      )}
    >
      {showDot && (
        <span
          className={cn(
            "h-1.5 w-1.5 rounded-full",
            variant === "success" && "bg-success",
            variant === "warning" && "bg-warning",
            variant === "destructive" && "bg-destructive",
            variant === "secondary" && "bg-muted-foreground",
            variant === "default" && "bg-primary"
          )}
        />
      )}
      {config.label}
    </Badge>
  );
}
