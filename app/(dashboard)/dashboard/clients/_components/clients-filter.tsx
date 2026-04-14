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
// ClientsFilter Component
// Single Responsibility: Filter controls for clients list
// ============================================================

export function ClientsFilter() {
  return (
    <div className="flex items-center gap-2">
      <SearchInput placeholder="Search clients..." className="w-64" />
      <Select defaultValue="all">
        <SelectTrigger className="w-32">
          <SelectValue placeholder="Status" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Status</SelectItem>
          <SelectItem value="active">Active</SelectItem>
          <SelectItem value="pending">Pending</SelectItem>
          <SelectItem value="inactive">Inactive</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
