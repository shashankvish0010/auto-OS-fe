"use client";

import type { Deployment } from "@/lib/types";
import { StatusBadge } from "@/components/shared";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { formatRelativeTime } from "@/lib/utils";
import { MoreHorizontal, ExternalLink, RefreshCw, Square, Trash } from "lucide-react";

// ============================================================
// DeploymentsTable Component
// Single Responsibility: Display deployments in a table format
// ============================================================

interface DeploymentsTableProps {
  deployments: Deployment[];
}

const environmentColors = {
  production: "bg-success/10 text-success border-success/20",
  staging: "bg-warning/10 text-warning border-warning/20",
  development: "bg-muted text-muted-foreground border-muted",
};

export function DeploymentsTable({ deployments }: DeploymentsTableProps) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Deployment</TableHead>
          <TableHead>Agent</TableHead>
          <TableHead>Environment</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Version</TableHead>
          <TableHead>Deployed</TableHead>
          <TableHead className="text-right">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {deployments.map((deployment) => (
          <TableRow key={deployment.id}>
            <TableCell>
              <div className="font-medium">{deployment.name}</div>
              {deployment.url && (
                <a
                  href={deployment.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-xs text-muted-foreground hover:text-primary"
                >
                  <ExternalLink className="h-3 w-3" />
                  {new URL(deployment.url).hostname}
                </a>
              )}
            </TableCell>
            <TableCell className="text-muted-foreground">
              {deployment.agentName}
            </TableCell>
            <TableCell>
              <Badge
                variant="outline"
                className={environmentColors[deployment.environment]}
              >
                {deployment.environment}
              </Badge>
            </TableCell>
            <TableCell>
              <StatusBadge status={deployment.status} />
            </TableCell>
            <TableCell>
              <code className="rounded bg-muted px-1.5 py-0.5 text-xs">
                v{deployment.version}
              </code>
            </TableCell>
            <TableCell>
              <div className="text-sm">{formatRelativeTime(deployment.deployedAt)}</div>
              <div className="text-xs text-muted-foreground">by {deployment.deployedBy}</div>
            </TableCell>
            <TableCell className="text-right">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <MoreHorizontal className="h-4 w-4" />
                    <span className="sr-only">Actions</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem>View Logs</DropdownMenuItem>
                  <DropdownMenuItem>
                    <RefreshCw className="mr-2 h-4 w-4" />
                    Redeploy
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Square className="mr-2 h-4 w-4" />
                    Stop
                  </DropdownMenuItem>
                  <DropdownMenuItem className="text-destructive">
                    <Trash className="mr-2 h-4 w-4" />
                    Delete
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
