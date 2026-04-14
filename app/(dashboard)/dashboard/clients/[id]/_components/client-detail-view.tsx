"use client";

import Link from "next/link";
import { ArrowLeft, Building2, Mail, Phone, Globe, Calendar, Activity, FileText, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { StatusBadge, StatCard } from "@/components/shared";
import { Badge } from "@/components/ui/badge";
import type { Client } from "@/lib/types";

interface ClientDetailViewProps {
  client: Client;
}

export function ClientDetailView({ client }: ClientDetailViewProps) {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/dashboard/clients">
              <ArrowLeft className="h-4 w-4" />
              <span className="sr-only">Back to clients</span>
            </Link>
          </Button>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-bold tracking-tight">{client.name}</h1>
              <StatusBadge status={client.status} />
            </div>
            <p className="text-sm text-muted-foreground">
              Client since {client.createdAt}
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Settings className="mr-2 h-4 w-4" />
            Configure
          </Button>
          <Button>
            <Activity className="mr-2 h-4 w-4" />
            View Activity
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <StatCard
          title="Active Agents"
          value={client.activeAgents}
          icon={Activity}
        />
        <StatCard
          title="Total Workflows"
          value={client.totalWorkflows}
          icon={FileText}
        />
        <StatCard
          title="API Calls (30d)"
          value="12,847"
          icon={Globe}
        />
        <StatCard
          title="Success Rate"
          value="99.2%"
          icon={Activity}
          change={{ value: 2.1, type: "increase" }}
        />
      </div>

      {/* Tabs */}
      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="agents">Agents</TabsTrigger>
          <TabsTrigger value="workflows">Workflows</TabsTrigger>
          <TabsTrigger value="logs">Activity Logs</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            {/* Contact Information */}
            <Card>
              <CardHeader>
                <CardTitle>Contact Information</CardTitle>
                <CardDescription>
                  Primary contact details for this client.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <Building2 className="h-4 w-4 text-muted-foreground" />
                  <span>{client.name}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <span>{client.email}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <span>+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center gap-3">
                  <Globe className="h-4 w-4 text-muted-foreground" />
                  <span>www.{client.name.toLowerCase().replace(/\s+/g, "")}.com</span>
                </div>
                <div className="flex items-center gap-3">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span>Joined {client.createdAt}</span>
                </div>
              </CardContent>
            </Card>

            {/* Subscription Details */}
            <Card>
              <CardHeader>
                <CardTitle>Subscription</CardTitle>
                <CardDescription>
                  Current plan and usage details.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Current Plan</span>
                  <Badge>Enterprise</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Billing Cycle</span>
                  <span>Annual</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Next Renewal</span>
                  <span>Jan 15, 2025</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Agent Limit</span>
                  <span>{client.activeAgents} / 50</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Workflow Limit</span>
                  <span>{client.totalWorkflows} / 100</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>
                Latest actions and events for this client.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { action: "Workflow completed", time: "2 minutes ago", status: "success" },
                  { action: "New agent deployed", time: "1 hour ago", status: "success" },
                  { action: "API key rotated", time: "3 hours ago", status: "info" },
                  { action: "Configuration updated", time: "Yesterday", status: "info" },
                  { action: "Workflow failed", time: "2 days ago", status: "error" },
                ].map((activity, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between border-b pb-4 last:border-0 last:pb-0"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`h-2 w-2 rounded-full ${
                          activity.status === "success"
                            ? "bg-green-500"
                            : activity.status === "error"
                            ? "bg-red-500"
                            : "bg-blue-500"
                        }`}
                      />
                      <span>{activity.action}</span>
                    </div>
                    <span className="text-sm text-muted-foreground">
                      {activity.time}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="agents">
          <Card>
            <CardHeader>
              <CardTitle>Active Agents</CardTitle>
              <CardDescription>
                AI agents deployed for this client.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-center py-12 text-muted-foreground">
                Agent management coming soon...
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="workflows">
          <Card>
            <CardHeader>
              <CardTitle>Workflows</CardTitle>
              <CardDescription>
                Automation workflows configured for this client.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-center py-12 text-muted-foreground">
                Workflow management coming soon...
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="logs">
          <Card>
            <CardHeader>
              <CardTitle>Activity Logs</CardTitle>
              <CardDescription>
                Complete activity history for this client.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-center py-12 text-muted-foreground">
                Activity logs coming soon...
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
