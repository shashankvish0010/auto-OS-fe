import React from "react";
import { PageHeader } from "./page-header";
import { DataCard } from "./data-card";
import { cn } from "@/lib/utils";

// ============================================================
// ListPage Layout Wrapper
// Single Responsibility: Provide consistent layout for list-style pages
// DRY: Eliminates repeated structure across all dashboard list views
// SRP: Encapsulates page structure so children focus only on data
// ============================================================

interface ListPageProps {
  title: string;
  description?: string;
  action?: React.ReactNode;
  cardTitle: string;
  cardDescription?: string;
  filter?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  contentClassName?: string;
}

export function ListPage({
  title,
  description,
  action,
  cardTitle,
  cardDescription,
  filter,
  children,
  className,
  contentClassName,
}: ListPageProps) {
  return (
    <div className={cn("space-y-6", className)}>
      <PageHeader title={title} description={description}>
        {action}
      </PageHeader>

      <DataCard
        title={cardTitle}
        description={cardDescription}
        actions={filter}
        contentClassName={contentClassName}
      >
        {children}
      </DataCard>
    </div>
  );
}
