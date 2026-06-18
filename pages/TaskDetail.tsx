import React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Textarea } from "../components/ui/textarea";

import { useState } from "react";
import { useParams } from "react-router-dom";

export default function TaskDetail() {
    const { projectId, taskId } = useParams()
    const [title] = useState("Prepare sprint demo")
    const [status, setStatus] = useState("In Progress")
    const [priority, setPriority] = useState("Medium")
    const [assignee, setAssignee] = useState("Jordan Lee")
    const handleSaveTask = () => {
      window.alert("Task updated")
    }
    const [draft, setDraft] = useState("")
    const [comments, setComments] = useState([
      {
        id: "1",
        author: "Avery",
        message: "@Jordan please confirm demo environment is ready.",
        mentioned: true,
        avatar:
          "/images/ui-prototype/2569234.jpg",
      },
      {
        id: "2",
        author: "Jordan",
        message: "Looks good. Updating checklist now.",
        mentioned: false,
        avatar:
          "/images/ui-prototype/2569234.jpg",
      },
    ])
    const handleAddComment = () => {
      if (!draft.trim()) {
        return
      }

      const newComment = {
        id: `${comments.length + 1}`,
        author: "You",
        message: draft,
        mentioned: draft.includes("@"),
        avatar:
          "/images/ui-prototype/2569234.jpg",
      }

      setComments((prev) => [newComment, ...prev])
      setDraft("")
    }
  return (
   <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="mx-auto flex w-full max-w-6xl min-w-0 flex-col gap-6 px-4 py-4 md:px-6">
          <section className="grid gap-4 lg:grid-cols-3">
      <Card className="border-border lg:col-span-2">
      <CardHeader>
      <CardTitle>{title}</CardTitle>
      <CardDescription>
      Project #{projectId ?? "-"} • Task #{taskId ?? "-"}
      </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
      <div className="grid gap-2">
      <Label htmlFor="assignee">Assignee</Label>
      <Input id="assignee" value={assignee} onChange={(event) => setAssignee(event.target.value)} />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
      <div className="grid gap-2">
      <Label>Status</Label>
      <Select value={status} onValueChange={setStatus}>
      <SelectTrigger>
      <SelectValue placeholder="Select status" />
      </SelectTrigger>
      <SelectContent className="bg-popover text-popover-foreground">
      <SelectItem value="To Do">To Do</SelectItem>
      <SelectItem value="In Progress">In Progress</SelectItem>
      <SelectItem value="Done">Done</SelectItem>
      </SelectContent>
      </Select>
      </div>
      <div className="grid gap-2">
      <Label>Priority</Label>
      <Select value={priority} onValueChange={setPriority}>
      <SelectTrigger>
      <SelectValue placeholder="Select priority" />
      </SelectTrigger>
      <SelectContent className="bg-popover text-popover-foreground">
      <SelectItem value="Low">Low</SelectItem>
      <SelectItem value="Medium">Medium</SelectItem>
      <SelectItem value="High">High</SelectItem>
      </SelectContent>
      </Select>
      </div>
      </div>

      <Button type="button" onClick={handleSaveTask}>Save Task</Button>
      </CardContent>
      </Card>

      <Card className="border-border">
      <CardHeader>
      <CardTitle className="text-base">Summary</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
      <div className="flex items-center justify-between text-sm">
      <span className="text-muted-foreground">Status</span>
      <Badge>{status}</Badge>
      </div>
      <div className="flex items-center justify-between text-sm">
      <span className="text-muted-foreground">Priority</span>
      <Badge variant={priority === "High" ? "destructive" : "secondary"}>{priority}</Badge>
      </div>
      <div className="text-sm">
      <span className="text-muted-foreground">Owner</span>
      <p className="mt-1 font-medium text-foreground">{assignee}</p>
      </div>
      </CardContent>
      </Card>
      </section>
  <section className="space-y-4">
      <Card className="border-border">
      <CardHeader>
      <CardTitle>Comments & activity</CardTitle>
      </CardHeader>
      <CardContent>
      <div className="space-y-3">
      {comments.map((comment) => (
      <div key={comment.id} className="rounded-lg border border-border bg-muted/40 p-3">
      <div className="flex items-start justify-between gap-3">
      <div className="flex items-start gap-3">
      <Avatar className="h-8 w-8">
      <AvatarImage src={comment.avatar} alt={comment.author} />
      <AvatarFallback>{comment.author.slice(0, 2)}</AvatarFallback>
      </Avatar>
      <div>
      <p className="text-sm font-medium text-foreground">{comment.author}</p>
      <p className="text-sm text-muted-foreground">{comment.message}</p>
      </div>
      </div>
      {comment.mentioned ? <Badge variant="secondary">Mention</Badge> : null}
      </div>
      </div>
      ))}
      </div>

      <div className="mt-4 space-y-2">
      <Textarea
      value={draft}
      onChange={(event) => setDraft(event.target.value)}
      placeholder="Write a comment and use @name to mention collaborators"
      />
      <Button type="button" onClick={handleAddComment}>Post comment</Button>
      </div>
      </CardContent>
      </Card>
      </section>
      </div>
    </div>
  );
}