import React from "react";
import type { Metadata } from "next";
import { ListPage } from "@/components/shared";
import { Button } from "@/components/ui/button";
import { getWorkflows } from "@/lib/data";
import { Plus } from "lucide-react";
import { WorkflowsGrid } from "./_components/workflows-grid";
import { WorkflowsFilter } from "./_components/workflows-filter";

export const metadata: Metadata = {
  title: "Workflows",
  description: "Manage your AI workflow automations",
};

// ============================================================
// WorkflowsPage
// Single Responsibility: Workflows list view
// Satisfies DRY: Uses ListPage abstraction for consistent layout
// ============================================================

export default function WorkflowsPage() {
  const workflows = getWorkflows();

  return (
    <ListPage
      title="Workflows"
      description="Create and manage your AI-powered workflow automations."
      action={
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          New Workflow
        </Button>
      }
      cardTitle="All Workflows"
      cardDescription={`${workflows.length} workflows configured`}
      filter={<WorkflowsFilter />}
      contentClassName="p-0"
    >
      <WorkflowsGrid workflows={workflows} />
    </ListPage>
  );
}
