"use client";

import type { Workflow } from "@/lib/types";
import { StatusBadge } from "@/components/shared";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatRelativeTime, formatPercentage } from "@/lib/utils";
import { Play, Pause, MoreHorizontal, Clock, Activity } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

// ============================================================
// WorkflowsGrid Component
// Single Responsibility: Display workflows in a grid layout
// ============================================================

interface WorkflowsGridProps {
  workflows: Workflow[];
}

export function WorkflowsGrid({ workflows }: WorkflowsGridProps) {
  return (
    <div className="grid gap-4 p-6 sm:grid-cols-2 lg:grid-cols-3">
      {workflows.map((workflow) => (
        <Card key={workflow.id} className="group relative">
          <CardHeader className="pb-3">
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <CardTitle className="text-base">{workflow.name}</CardTitle>
                <p className="text-xs text-muted-foreground line-clamp-2">
                  {workflow.description}
                </p>
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem>View Details</DropdownMenuItem>
                  <DropdownMenuItem>Edit Workflow</DropdownMenuItem>
                  <DropdownMenuItem>Duplicate</DropdownMenuItem>
                  <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <StatusBadge status={workflow.status} />
              {workflow.category && (
                <Badge variant="outline" className="text-xs">
                  {workflow.category}
                </Badge>
              )}
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="space-y-1">
                <p className="text-muted-foreground flex items-center gap-1">
                  <Activity className="h-3 w-3" />
                  Runs Today
                </p>
                <p className="font-semibold">{workflow.runsToday}</p>
              </div>
              <div className="space-y-1">
                <p className="text-muted-foreground">Success Rate</p>
                <p className="font-semibold text-success">
                  {formatPercentage(workflow.successRate)}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between border-t pt-3">
              <span className="flex items-center gap-1 text-xs text-muted-foreground">
                <Clock className="h-3 w-3" />
                {formatRelativeTime(workflow.lastRun)}
              </span>
              <Button
                variant="ghost"
                size="sm"
                className="h-8"
              >
                {workflow.status === "active" ? (
                  <>
                    <Pause className="mr-1 h-3 w-3" />
                    Pause
                  </>
                ) : (
                  <>
                    <Play className="mr-1 h-3 w-3" />
                    Start
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
