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
// OutputsFilter Component
// Single Responsibility: Filter controls for outputs list
// ============================================================

export function OutputsFilter() {
  return (
    <div className="flex items-center gap-2">
      <SearchInput placeholder="Search outputs..." className="w-64" />
      <Select defaultValue="all">
        <SelectTrigger className="w-32">
          <SelectValue placeholder="Type" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Types</SelectItem>
          <SelectItem value="report">Reports</SelectItem>
          <SelectItem value="data">Data</SelectItem>
          <SelectItem value="notification">Notifications</SelectItem>
          <SelectItem value="log">Logs</SelectItem>
        </SelectContent>
      </Select>
      <Select defaultValue="all">
        <SelectTrigger className="w-32">
          <SelectValue placeholder="Status" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Status</SelectItem>
          <SelectItem value="completed">Completed</SelectItem>
          <SelectItem value="processing">Processing</SelectItem>
          <SelectItem value="pending">Pending</SelectItem>
          <SelectItem value="failed">Failed</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
