"use client";

import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { Search, X } from "lucide-react";
import { useCallback, useState, useTransition } from "react";

// ============================================================
// SearchInput Component
// Single Responsibility: Search input with clear functionality
// DRY: Reusable search component for all list views
// ============================================================

interface SearchInputProps {
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  onSearch?: (value: string) => void;
  className?: string;
  debounceMs?: number;
}

export function SearchInput({
  placeholder = "Search...",
  value: controlledValue,
  onChange,
  onSearch,
  className,
}: SearchInputProps) {
  const [internalValue, setInternalValue] = useState("");
  const [isPending, startTransition] = useTransition();
  
  const value = controlledValue ?? internalValue;
  const setValue = onChange ?? setInternalValue;

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const newValue = e.target.value;
      setValue(newValue);
      if (onSearch) {
        startTransition(() => {
          onSearch(newValue);
        });
      }
    },
    [setValue, onSearch]
  );

  const handleClear = useCallback(() => {
    setValue("");
    if (onSearch) {
      startTransition(() => {
        onSearch("");
      });
    }
  }, [setValue, onSearch]);

  return (
    <div className={cn("relative", className)}>
      <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
      <Input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={handleChange}
        className={cn(
          "pl-9 pr-9",
          isPending && "opacity-70"
        )}
      />
      {value && (
        <button
          type="button"
          onClick={handleClear}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
        >
          <X className="h-4 w-4" />
          <span className="sr-only">Clear search</span>
        </button>
      )}
    </div>
  );
}
