import { getAverageSuccessRate } from "@/lib/data";
import { formatPercentage, formatCompactNumber } from "@/lib/utils";
import { Progress } from "@/components/ui/progress";

// ============================================================
// QuickStats Component
// Single Responsibility: Display platform performance metrics
// ============================================================

interface QuickStatsProps {
  totalRunsToday: number;
}

export function QuickStats({ totalRunsToday }: QuickStatsProps) {
  const averageSuccessRate = getAverageSuccessRate();

  const stats = [
    {
      label: "Total Runs Today",
      value: formatCompactNumber(totalRunsToday),
      subtext: "workflow executions",
    },
    {
      label: "Average Success Rate",
      value: formatPercentage(averageSuccessRate),
      progress: averageSuccessRate,
    },
    {
      label: "API Uptime",
      value: "99.9%",
      progress: 99.9,
    },
    {
      label: "Response Time",
      value: "142ms",
      subtext: "average latency",
    },
  ];

  return (
    <div className="space-y-6">
      {stats.map((stat) => (
        <div key={stat.label} className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">{stat.label}</span>
            <span className="text-sm font-semibold">{stat.value}</span>
          </div>
          {stat.progress !== undefined ? (
            <Progress value={stat.progress} className="h-2" />
          ) : (
            <p className="text-xs text-muted-foreground">{stat.subtext}</p>
          )}
        </div>
      ))}
    </div>
  );
}
