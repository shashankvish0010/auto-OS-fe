"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { toast } from "sonner";

interface NotificationSetting {
  id: string;
  label: string;
  description: string;
  email: boolean;
  push: boolean;
  slack: boolean;
}

const defaultNotifications: NotificationSetting[] = [
  {
    id: "workflow-complete",
    label: "Workflow Completed",
    description: "Get notified when a workflow finishes running.",
    email: true,
    push: true,
    slack: false,
  },
  {
    id: "workflow-failed",
    label: "Workflow Failed",
    description: "Get notified when a workflow fails.",
    email: true,
    push: true,
    slack: true,
  },
  {
    id: "deployment-status",
    label: "Deployment Status",
    description: "Get notified about deployment status changes.",
    email: true,
    push: false,
    slack: true,
  },
  {
    id: "new-client",
    label: "New Client Added",
    description: "Get notified when a new client is added.",
    email: false,
    push: true,
    slack: false,
  },
  {
    id: "security-alerts",
    label: "Security Alerts",
    description: "Get notified about security-related events.",
    email: true,
    push: true,
    slack: true,
  },
];

export function NotificationSettings() {
  const [isLoading, setIsLoading] = useState(false);
  const [notifications, setNotifications] = useState(defaultNotifications);

  const updateNotification = (
    id: string,
    channel: "email" | "push" | "slack",
    value: boolean
  ) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, [channel]: value } : n))
    );
  };

  const handleSave = async () => {
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsLoading(false);
    toast.success("Notification preferences saved");
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Notification Preferences</CardTitle>
          <CardDescription>
            Choose how you want to be notified about important events.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {/* Header */}
            <div className="grid grid-cols-[1fr,80px,80px,80px] items-center gap-4 text-sm font-medium text-muted-foreground">
              <div>Event</div>
              <div className="text-center">Email</div>
              <div className="text-center">Push</div>
              <div className="text-center">Slack</div>
            </div>

            <Separator />

            {/* Notification rows */}
            {notifications.map((notification, index) => (
              <div key={notification.id}>
                <div className="grid grid-cols-[1fr,80px,80px,80px] items-center gap-4">
                  <div className="space-y-0.5">
                    <Label className="text-sm font-medium">
                      {notification.label}
                    </Label>
                    <p className="text-xs text-muted-foreground">
                      {notification.description}
                    </p>
                  </div>
                  <div className="flex justify-center">
                    <Switch
                      checked={notification.email}
                      onCheckedChange={(checked) =>
                        updateNotification(notification.id, "email", checked)
                      }
                      aria-label={`Email notification for ${notification.label}`}
                    />
                  </div>
                  <div className="flex justify-center">
                    <Switch
                      checked={notification.push}
                      onCheckedChange={(checked) =>
                        updateNotification(notification.id, "push", checked)
                      }
                      aria-label={`Push notification for ${notification.label}`}
                    />
                  </div>
                  <div className="flex justify-center">
                    <Switch
                      checked={notification.slack}
                      onCheckedChange={(checked) =>
                        updateNotification(notification.id, "slack", checked)
                      }
                      aria-label={`Slack notification for ${notification.label}`}
                    />
                  </div>
                </div>
                {index < notifications.length - 1 && (
                  <Separator className="mt-4" />
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Button onClick={handleSave} disabled={isLoading}>
          {isLoading ? "Saving..." : "Save Preferences"}
        </Button>
      </div>
    </div>
  );
}
