import React from "react";
import type { Metadata } from "next";
import { ListPage } from "@/components/shared";
import { Button } from "@/components/ui/button";
import { getDeployments } from "@/lib/data";
import { Plus } from "lucide-react";
import { DeploymentsTable } from "./_components/deployments-table";
import { DeploymentsFilter } from "./_components/deployments-filter";

export const metadata: Metadata = {
  title: "Deployments",
  description: "Monitor and manage your AI agent deployments",
};

// ============================================================
// DeploymentsPage
// Single Responsibility: Deployments list view
// Satisfies DRY: Uses ListPage abstraction for consistent layout
// ============================================================

export default function DeploymentsPage() {
  const deployments = getDeployments();

  return (
    <ListPage
      title="Deployments"
      description="Monitor and manage your AI agent deployments across environments."
      action={
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          New Deployment
        </Button>
      }
      cardTitle="All Deployments"
      cardDescription={`${deployments.length} deployments total`}
      filter={<DeploymentsFilter />}
    >
      <DeploymentsTable deployments={deployments} />
    </ListPage>
  );
}
