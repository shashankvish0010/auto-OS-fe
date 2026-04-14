import React from "react";
import type { Metadata } from "next";
import { ListPage } from "@/components/shared";
import { Button } from "@/components/ui/button";
import { getClients } from "@/lib/data";
import { Plus } from "lucide-react";
import { ClientsTable } from "./_components/clients-table";
import { ClientsFilter } from "./_components/clients-filter";

export const metadata: Metadata = {
  title: "Clients",
  description: "Manage your clients and their AI agents",
};

// ============================================================
// ClientsPage
// Single Responsibility: Clients list view
// Satisfies DRY: Uses ListPage abstraction for consistent layout
// ============================================================

export default function ClientsPage() {
  const clients = getClients();

  return (
    <ListPage
      title="Clients"
      description="Manage your clients and their AI agent configurations."
      action={
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Add Client
        </Button>
      }
      cardTitle="All Clients"
      cardDescription={`${clients.length} total clients`}
      filter={<ClientsFilter />}
    >
      <ClientsTable clients={clients} />
    </ListPage>
  );
}
