"use client";

import React from "react";
import { ListPage } from "@/components/shared";
import { useAllOutputs } from "@/lib/api";
import OutputsTable from "./_components/outputs-table";
import { OutputsFilter } from "./_components/outputs-filter";
import { Loader2 } from "lucide-react";

// ============================================================
// OutputsPage
// Single Responsibility: Workflow intelligence list view
// Integrated with production /outputs registry
// ============================================================

export default function OutputsPage() {
  const { data: response, isLoading } = useAllOutputs();
  const outputs = response?.data || [];

  return (
    <ListPage
      title="Intelligence Registry"
      description="Access durable state and generated reports from all autonomous missions."
      cardTitle="Mission History"
      cardDescription={
        isLoading ? "Synchronizing ledger..." : `${outputs.length} intelligence packages retrieved`
      }
      filter={<OutputsFilter />}
    >
      {isLoading ? (
        <div className="h-64 flex flex-col items-center justify-center gap-4 text-muted-foreground bg-muted/5 rounded-xl border border-dashed">
          <Loader2 className="w-8 h-8 animate-spin opacity-20" />
          <span className="text-xs font-bold uppercase tracking-widest opacity-40">Syncing Intelligence...</span>
        </div>
      ) : (
        <OutputsTable outputs={outputs} />
      )}
    </ListPage>
  );
}
