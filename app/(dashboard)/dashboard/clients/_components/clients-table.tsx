"use client";

import Link from "next/link";
import type { Client } from "@/lib/types";
import { StatusBadge } from "@/components/shared";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { formatRelativeTime, getInitials } from "@/lib/utils";
import { MoreHorizontal, Eye, Edit, Trash } from "lucide-react";

// ============================================================
// ClientsTable Component
// Single Responsibility: Display clients in a table format
// ============================================================

interface ClientsTableProps {
  clients: Client[];
}

export function ClientsTable({ clients }: ClientsTableProps) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Client</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="text-center">Active Agents</TableHead>
          <TableHead>Last Activity</TableHead>
          <TableHead className="text-right">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {clients.map((client) => (
          <TableRow key={client.id}>
            <TableCell>
              <div className="flex items-center gap-3">
                <Avatar className="h-9 w-9">
                  <AvatarFallback className="bg-primary/10 text-primary text-sm">
                    {getInitials(client.name)}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <Link
                    href={`/dashboard/clients/${client.id}`}
                    className="font-medium hover:text-primary hover:underline"
                  >
                    {client.name}
                  </Link>
                  <p className="text-sm text-muted-foreground">{client.email}</p>
                </div>
              </div>
            </TableCell>
            <TableCell>
              <StatusBadge status={client.status} />
            </TableCell>
            <TableCell className="text-center">
              <span className="font-medium">{client.activeAgents}</span>
            </TableCell>
            <TableCell className="text-muted-foreground">
              {formatRelativeTime(client.lastActivity)}
            </TableCell>
            <TableCell className="text-right">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <MoreHorizontal className="h-4 w-4" />
                    <span className="sr-only">Actions</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem asChild>
                    <Link href={`/dashboard/clients/${client.id}`}>
                      <Eye className="mr-2 h-4 w-4" />
                      View Details
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Edit className="mr-2 h-4 w-4" />
                    Edit
                  </DropdownMenuItem>
                  <DropdownMenuItem className="text-destructive">
                    <Trash className="mr-2 h-4 w-4" />
                    Delete
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
