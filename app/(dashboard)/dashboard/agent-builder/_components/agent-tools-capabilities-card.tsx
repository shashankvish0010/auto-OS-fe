import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Search, 
  Database, 
  Mail, 
  MessageSquare, 
  BarChart, 
  FileText, 
  Plug, 
  Webhook,
} from "lucide-react";
import type { AgentTool, AgentCapability } from "@/lib/types";

const toolIcons: Record<string, any> = {
  Search,
  Database,
  Mail,
  MessageSquare,
  BarChart,
  FileText,
  Plug,
  Webhook,
};

interface AgentToolsCapabilitiesCardProps {
  availableTools: AgentTool[];
  selectedTools: string[];
  toggleTool: (toolId: string) => void;
  capabilities: AgentCapability[];
  toggleCapability: (capId: string) => void;
}

export function AgentToolsCapabilitiesCard({
  availableTools,
  selectedTools,
  toggleTool,
  capabilities,
  toggleCapability,
}: AgentToolsCapabilitiesCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Tools & Capabilities</CardTitle>
        <CardDescription>Enable tools and capabilities for your agent</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="tools">
          <TabsList className="mb-4">
            <TabsTrigger value="tools">Tools</TabsTrigger>
            <TabsTrigger value="capabilities">Capabilities</TabsTrigger>
          </TabsList>
          <TabsContent value="tools">
            <div className="grid gap-3 sm:grid-cols-2">
              {availableTools.map((tool) => {
                const Icon = toolIcons[tool.icon] || Plug;
                return (
                  <div
                    key={tool.id}
                    className="flex items-start space-x-3 rounded-lg border p-3"
                  >
                    <Checkbox
                      id={tool.id}
                      checked={selectedTools.includes(tool.id)}
                      onCheckedChange={() => toggleTool(tool.id)}
                    />
                    <div className="flex-1 space-y-1">
                      <label
                        htmlFor={tool.id}
                        className="flex items-center gap-2 text-sm font-medium cursor-pointer"
                      >
                        <Icon className="h-4 w-4 text-muted-foreground" />
                        {tool.name}
                      </label>
                      <p className="text-xs text-muted-foreground line-clamp-2">
                        {tool.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </TabsContent>
          <TabsContent value="capabilities">
            <div className="space-y-3">
              {capabilities.map((cap) => (
                <div
                  key={cap.id}
                  className="flex items-center justify-between rounded-lg border p-3"
                >
                  <Label htmlFor={cap.id} className="cursor-pointer">
                    {cap.name}
                  </Label>
                  <Switch
                    id={cap.id}
                    checked={cap.enabled}
                    onCheckedChange={() => toggleCapability(cap.id)}
                  />
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
