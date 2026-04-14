import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { ArrowDown, ArrowUp, Minus, type LucideIcon } from "lucide-react";

// ============================================================
// StatCard Component
// Single Responsibility: Display a single statistic with trend
// DRY: Reusable for all dashboard metric displays
// ============================================================

interface StatCardProps {
  title: string;
  value: string | number;
  icon?: LucideIcon;
  change?: {
    value: number;
    type: "increase" | "decrease" | "neutral";
  };
  description?: string;
  className?: string;
}

export function StatCard({
  title,
  value,
  icon: Icon,
  change,
  description,
  className,
}: StatCardProps) {
  return (
    <Card className={cn("relative overflow-hidden", className)}>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        {Icon && (
          <Icon className="h-4 w-4 text-muted-foreground" />
        )}
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        {(change || description) && (
          <div className="mt-1 flex items-center gap-1 text-xs">
            {change && (
              <>
                {change.type === "increase" && (
                  <ArrowUp className="h-3 w-3 text-success" />
                )}
                {change.type === "decrease" && (
                  <ArrowDown className="h-3 w-3 text-destructive" />
                )}
                {change.type === "neutral" && (
                  <Minus className="h-3 w-3 text-muted-foreground" />
                )}
                <span
                  className={cn(
                    "font-medium",
                    change.type === "increase" && "text-success",
                    change.type === "decrease" && "text-destructive",
                    change.type === "neutral" && "text-muted-foreground"
                  )}
                >
                  {change.value > 0 ? "+" : ""}
                  {change.value}%
                </span>
              </>
            )}
            {description && (
              <span className="text-muted-foreground">{description}</span>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
