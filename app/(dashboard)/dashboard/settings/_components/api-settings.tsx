"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Copy, Eye, EyeOff, RefreshCw, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { type ApiKey } from "@/lib/types";




const mockApiKeys: ApiKey[] = [
  {
    id: "1",
    name: "Production API Key",
    key: "aizen_prod_sk_1234567890abcdef",
    createdAt: "2024-01-15",
    lastUsed: "2024-03-10",
    environment: "production",
  },
  {
    id: "2",
    name: "Development API Key",
    key: "aizen_dev_sk_0987654321fedcba",
    createdAt: "2024-02-20",
    lastUsed: "2024-03-09",
    environment: "development",
  },
];


export function ApiSettings() {
  const [apiKeys, setApiKeys] = useState(mockApiKeys);
  const [showKey, setShowKey] = useState<Record<string, boolean>>({});
  const [newKeyName, setNewKeyName] = useState("");
  const [isCreating, setIsCreating] = useState(false);

  const toggleShowKey = (id: string) => {
    setShowKey((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const copyKey = (key: string) => {
    navigator.clipboard.writeText(key);
    toast.success("API key copied to clipboard");
  };

  const deleteKey = (id: string) => {
    setApiKeys((prev) => prev.filter((k) => k.id !== id));
    toast.success("API key deleted");
  };

  const createKey = async () => {
    if (!newKeyName.trim()) {
      toast.error("Please enter a name for the API key");
      return;
    }

    setIsCreating(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const newKey: ApiKey = {
      id: Date.now().toString(),
      name: newKeyName,
      key: `aizen_new_sk_${Math.random().toString(36).substring(2, 18)}`,
      createdAt: new Date().toISOString().split("T")[0],
      lastUsed: "Never",
      environment: "development",
    };


    setApiKeys((prev) => [...prev, newKey]);
    setNewKeyName("");
    setIsCreating(false);
    toast.success("API key created successfully");
  };

  const maskKey = (key: string) => {
    return key.substring(0, 12) + "•".repeat(20);
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>API Keys</CardTitle>
          <CardDescription>
            Manage your API keys for programmatic access to AIzen.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Create new key */}
          <div className="flex gap-4">
            <div className="flex-1">
              <Label htmlFor="new-key-name" className="sr-only">
                New API Key Name
              </Label>
              <Input
                id="new-key-name"
                placeholder="Enter API key name..."
                value={newKeyName}
                onChange={(e) => setNewKeyName(e.target.value)}
              />
            </div>
            <Button onClick={createKey} disabled={isCreating}>
              {isCreating ? "Creating..." : "Create Key"}
            </Button>
          </div>

          {/* Existing keys */}
          <div className="space-y-4">
            {apiKeys.map((apiKey) => (
              <div
                key={apiKey.id}
                className="flex flex-col gap-4 rounded-lg border p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-medium">{apiKey.name}</span>
                    <Badge variant="outline" className="text-xs capitalize">
                      {apiKey.environment}
                    </Badge>

                  </div>
                  <div className="font-mono text-sm text-muted-foreground">
                    {showKey[apiKey.id] ? apiKey.key : maskKey(apiKey.key)}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Created: {apiKey.createdAt} • Last used: {apiKey.lastUsed}
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => toggleShowKey(apiKey.id)}
                    aria-label={showKey[apiKey.id] ? "Hide key" : "Show key"}
                  >
                    {showKey[apiKey.id] ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => copyKey(apiKey.key)}
                    aria-label="Copy key"
                  >
                    <Copy className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => deleteKey(apiKey.id)}
                    aria-label="Delete key"
                    className="text-destructive hover:text-destructive"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Webhooks</CardTitle>
          <CardDescription>
            Configure webhook endpoints for real-time event notifications.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center rounded-lg border border-dashed p-8 text-center">
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">
                No webhooks configured yet.
              </p>
              <Button variant="outline" size="sm">
                Add Webhook
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
