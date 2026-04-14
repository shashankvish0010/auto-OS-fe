"use client";

import { SearchInput } from "@/components/shared";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

// ============================================================
// DeploymentsFilter Component
// Single Responsibility: Filter controls for deployments list
// ============================================================

export function DeploymentsFilter() {
  return (
    <div className="flex items-center gap-2">
      <SearchInput placeholder="Search deployments..." className="w-64" />
      <Select defaultValue="all">
        <SelectTrigger className="w-32">
          <SelectValue placeholder="Environment" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Envs</SelectItem>
          <SelectItem value="production">Production</SelectItem>
          <SelectItem value="staging">Staging</SelectItem>
          <SelectItem value="development">Development</SelectItem>
        </SelectContent>
      </Select>
      <Select defaultValue="all">
        <SelectTrigger className="w-32">
          <SelectValue placeholder="Status" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Status</SelectItem>
          <SelectItem value="live">Live</SelectItem>
          <SelectItem value="deploying">Deploying</SelectItem>
          <SelectItem value="failed">Failed</SelectItem>
          <SelectItem value="stopped">Stopped</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
