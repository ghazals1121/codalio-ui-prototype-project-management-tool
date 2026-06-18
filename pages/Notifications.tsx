import React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "../components/ui/tabs";

import { useMemo, useState } from "react";

export default function Notifications() {
    const [filter, setFilter] = useState("all")
    const [notifications, setNotifications] = useState([
      {
        id: "n1",
        type: "assigned",
        actor: "Maya",
        message: "Maya assigned you to 'Finalize launch checklist'.",
        time: "2m ago",
        read: false,
        avatar:
          "/images/ui-prototype/2569234.jpg",
      },
      {
        id: "n2",
        type: "mentions",
        actor: "Dylan",
        message: "Dylan mentioned you in project updates.",
        time: "15m ago",
        read: false,
        avatar:
          "/images/ui-prototype/2569234.jpg",
      },
      {
        id: "n3",
        type: "system",
        actor: "System",
        message: "Workspace backup completed successfully.",
        time: "1h ago",
        read: true,
        avatar:
          "/images/ui-prototype/2569234.jpg",
      },
    ])
    const filteredNotifications = useMemo(() => {
      if (filter === "all") {
        return notifications
      }
      return notifications.filter((item) => item.type === filter)
    }, [notifications, filter])
    const handleMarkAllRead = () => {
      setNotifications((prev) => prev.map((item) => ({ ...item, read: true })))
    }
    const dismissNotification = (id: string) => {
      setNotifications((prev) => prev.filter((item) => item.id !== id))
    }
  return (
   <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="mx-auto flex w-full max-w-6xl min-w-0 flex-col gap-6 px-4 py-4 md:px-6">
          <section className="space-y-4">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
      <Tabs value={filter} onValueChange={setFilter}>
      <TabsList>
      <TabsTrigger value="all">All</TabsTrigger>
      <TabsTrigger value="assigned">Assigned</TabsTrigger>
      <TabsTrigger value="mentions">Mentions</TabsTrigger>
      <TabsTrigger value="system">System</TabsTrigger>
      </TabsList>
      </Tabs>
      <Button type="button" variant="outline" onClick={handleMarkAllRead}>Mark all as read</Button>
      </div>

      <div className="space-y-3">
      {filteredNotifications.map((item) => (
      <Card key={item.id} className="border-border">
      <CardContent className="flex items-center justify-between gap-3 p-4">
      <div className="flex min-w-0 items-center gap-3">
      <Avatar className="h-8 w-8">
      <AvatarImage src={item.avatar} alt={item.actor} />
      <AvatarFallback>{item.actor.slice(0, 2)}</AvatarFallback>
      </Avatar>
      <div className="min-w-0">
      <p className="truncate text-sm text-foreground">{item.message}</p>
      <p className="text-xs text-muted-foreground">{item.time}</p>
      </div>
      </div>
      <div className="flex items-center gap-2">
      {!item.read ? <Badge variant="secondary">New</Badge> : null}
      <Button type="button" size="sm" variant="outline" onClick={() => window.alert(`Open ${item.id}`)}>
      Open
      </Button>
      <Button type="button" size="sm" variant="ghost" onClick={() => dismissNotification(item.id)}>
      Dismiss
      </Button>
      </div>
      </CardContent>
      </Card>
      ))}
      </div>
      </section>
      </div>
    </div>
  );
}