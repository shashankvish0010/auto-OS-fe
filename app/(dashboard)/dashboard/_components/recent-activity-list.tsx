import type { ActivityItem } from "@/lib/types";
import { formatRelativeTime } from "@/lib/utils";
import { 
  Users, 
  Workflow, 
  Rocket, 
  FileOutput, 
  Settings,
  AlertCircle,
  CheckCircle,
  Pause,
  Play,
} from "lucide-react";
import { cn } from "@/lib/utils";

// ============================================================
// RecentActivityList Component
// Single Responsibility: Display recent activity items
// ============================================================

interface RecentActivityListProps {
  activities: ActivityItem[];
}

const typeIcons = {
  client: Users,
  workflow: Workflow,
  deployment: Rocket,
  output: FileOutput,
  system: Settings,
};

const actionStyles: Record<string, { icon: typeof CheckCircle; className: string }> = {
  completed: { icon: CheckCircle, className: "text-success" },
  deployed: { icon: Rocket, className: "text-success" },
  created: { icon: Play, className: "text-primary" },
  updated: { icon: Settings, className: "text-muted-foreground" },
  paused: { icon: Pause, className: "text-warning" },
  failed: { icon: AlertCircle, className: "text-destructive" },
  generated: { icon: FileOutput, className: "text-success" },
  maintenance: { icon: Settings, className: "text-muted-foreground" },
};

export function RecentActivityList({ activities }: RecentActivityListProps) {
  return (
    <div className="space-y-4">
      {activities.map((activity) => {
        const TypeIcon = typeIcons[activity.type] || Settings;
        const actionConfig = actionStyles[activity.action] || { 
          icon: Settings, 
          className: "text-muted-foreground" 
        };

        return (
          <div
            key={activity.id}
            className="flex items-start gap-3 rounded-lg p-2 transition-colors hover:bg-muted/50"
          >
            <div className={cn(
              "mt-0.5 rounded-full p-1.5",
              activity.action === "failed" ? "bg-destructive/10" : "bg-muted"
            )}>
              <TypeIcon className={cn("h-4 w-4", actionConfig.className)} />
            </div>
            <div className="flex-1 space-y-1">
              <p className="text-sm leading-tight">{activity.description}</p>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <span>{formatRelativeTime(activity.timestamp)}</span>
                {activity.user && (
                  <>
                    <span>•</span>
                    <span>{activity.user}</span>
                  </>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
