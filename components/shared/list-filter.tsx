"use client";

import { SearchInput } from "./search-input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

// ============================================================
// ListFilter Component (Compound Component Pattern)
// Single Responsibility: Provide a unified interface for list filtering
// DRY: Replaces duplicated filter logic across all list views
// ============================================================

interface ListFilterProps {
  children?: React.ReactNode;
  searchPlaceholder?: string;
  searchValue?: string;
  onSearchChange?: (value: string) => void;
  className?: string;
}

export function ListFilter({
  children,
  searchPlaceholder = "Search...",
  searchValue,
  onSearchChange,
  className,
}: ListFilterProps) {
  return (
    <div className={cn("flex flex-wrap items-center gap-2", className)}>
      <SearchInput
        placeholder={searchPlaceholder}
        value={searchValue}
        onSearch={onSearchChange}
        className="w-full sm:w-64"
      />
      {children}
    </div>
  );
}

interface ListFilterSelectProps {
  label: string;
  options: { label: string; value: string }[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  className?: string;
}

export function ListFilterSelect({
  label,
  options,
  value,
  defaultValue,
  onValueChange,
  className,
}: ListFilterSelectProps) {
  return (
    <Select value={value} defaultValue={defaultValue} onValueChange={onValueChange}>
      <SelectTrigger className={cn("w-full sm:w-32", className)}>
        <SelectValue placeholder={label} />
      </SelectTrigger>
      <SelectContent>
        {options.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

// Attach sub-components
ListFilter.Select = ListFilterSelect;
