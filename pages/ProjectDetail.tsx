import React from "react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Switch } from "../components/ui/switch";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Textarea } from "../components/ui/textarea";
import StatusBadge from "../components/StatusBadge";

import { useMemo, useState } from "react";
import { useParams } from "react-router-dom";

export default function ProjectDetail() {
    const { projectId } = useParams()
    const [activeTab, setActiveTab] = useState("tasks")
    const [draftComment, setDraftComment] = useState("")
    const [clientName, setClientName] = useState("Northwind")
    const [autoNotify, setAutoNotify] = useState(true)
    const [comments, setComments] = useState([
      { id: "1", author: "Maya", message: "Homepage copy finalized and approved." },
      { id: "2", author: "Dylan", message: "QA passed for signup flow." },
    ])
    const tasks = useMemo(
      () => [
        { id: "t1", title: "Finalize launch checklist", assignee: "Maya", due: "Jun 16", priority: "High", status: "in_progress" },
        { id: "t2", title: "SEO metadata review", assignee: "Sam", due: "Jun 18", priority: "Medium", status: "todo" },
        { id: "t3", title: "Publish announcement", assignee: "Nora", due: "Jun 20", priority: "Low", status: "done" },
      ],
      []
    )
    const handleAddComment = () => {
      if (!draftComment.trim()) {
        return
      }

      setComments((prev) => [{ id: `${prev.length + 1}`, author: "You", message: draftComment }, ...prev])
      setDraftComment("")
    }
    const handleSaveSettings = () => {
      window.alert("Project settings saved")
    }
  return (
   <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="mx-auto flex w-full max-w-6xl min-w-0 flex-col gap-6 px-4 py-4 md:px-6">
          <section className="space-y-4">
      <Card className="border-border">
      <CardHeader className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
      <div>
      <CardTitle>Website Relaunch</CardTitle>
      <CardDescription>Project #{projectId ?? "-"} • Cross-team marketing and product launch</CardDescription>
      <div className="mt-3 flex items-center gap-2">
      <StatusBadge status="in_progress" />
      <StatusBadge status="active" />
      </div>
      </div>
      <div className="flex items-center gap-2">
      <Button type="button" onClick={() => window.alert("Add task")}>Add Task</Button>
      <Button type="button" variant="outline" onClick={() => window.alert("Edit settings")}>
      Edit Settings
      </Button>
      </div>
      </CardHeader>
      </Card>
      </section>
  <section className="space-y-4">
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
      <TabsList>
      <TabsTrigger value="tasks">Tasks</TabsTrigger>
      <TabsTrigger value="comments">Comments</TabsTrigger>
      <TabsTrigger value="settings">Settings</TabsTrigger>
      </TabsList>

      <TabsContent value="tasks" className="mt-4">
      <Card className="border-border">
      <CardHeader>
      <CardTitle className="text-base">Task list</CardTitle>
      </CardHeader>
      <CardContent>
      <div className="overflow-x-auto">
      <Table>
      <TableHeader>
      <TableRow>
      <TableHead>Task</TableHead>
      <TableHead>Assignee</TableHead>
      <TableHead>Due</TableHead>
      <TableHead>Priority</TableHead>
      <TableHead>Status</TableHead>
      </TableRow>
      </TableHeader>
      <TableBody>
      {tasks.map((task) => (
      <TableRow key={task.id}>
      <TableCell>{task.title}</TableCell>
      <TableCell>{task.assignee}</TableCell>
      <TableCell>{task.due}</TableCell>
      <TableCell>{task.priority}</TableCell>
      <TableCell>
      <StatusBadge status={task.status} />
      </TableCell>
      </TableRow>
      ))}
      </TableBody>
      </Table>
      </div>
      </CardContent>
      </Card>
      </TabsContent>

      <TabsContent value="comments" className="mt-4">
      <Card className="border-border">
      <CardHeader>
      <CardTitle className="text-base">Team comments</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
      {comments.map((comment) => (
      <div key={comment.id} className="rounded-lg border border-border p-3 text-sm">
      <p className="font-medium text-foreground">{comment.author}</p>
      <p className="text-muted-foreground">{comment.message}</p>
      </div>
      ))}
      <Textarea value={draftComment} onChange={(event) => setDraftComment(event.target.value)} placeholder="Write update" />
      <Button type="button" onClick={handleAddComment}>Add comment</Button>
      </CardContent>
      </Card>
      </TabsContent>

      <TabsContent value="settings" className="mt-4">
      <Card className="border-border">
      <CardHeader>
      <CardTitle className="text-base">Project settings</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
      <div className="grid gap-2">
      <label htmlFor="client-name" className="text-sm font-medium">Client name</label>
      <Input id="client-name" value={clientName} onChange={(event) => setClientName(event.target.value)} />
      </div>
      <div className="flex items-center justify-between rounded-lg border border-border p-3">
      <div>
      <p className="text-sm font-medium text-foreground">Notify on due-date changes</p>
      <p className="text-xs text-muted-foreground">Keeps everyone updated automatically.</p>
      </div>
      <Switch checked={autoNotify} onCheckedChange={setAutoNotify} />
      </div>
      <Button type="button" onClick={handleSaveSettings}>Save settings</Button>
      </CardContent>
      </Card>
      </TabsContent>
      </Tabs>
      </section>
      </div>
    </div>
  );
}