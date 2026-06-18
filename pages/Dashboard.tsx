import React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";
import StatusBadge from "../components/StatusBadge";

import { ListPlus, Plus } from "lucide-react";
import { useMemo, useState } from "react";

export default function Dashboard() {
    const metrics = [
      { label: "Total Tasks", value: "42", status: "active" },
      { label: "In Progress", value: "17", status: "in_progress" },
      { label: "Completed", value: "20", status: "done" },
      { label: "Overdue", value: "5", status: "overdue" },
    ]
    const [searchText, setSearchText] = useState("")
    const [statusFilter, setStatusFilter] = useState("all")
    const [sortBy, setSortBy] = useState("due")
    const tasks = [
      {
        id: "t1",
        title: "Finalize sprint demo",
        project: "Website Relaunch",
        assignee: "Maya",
        dueDate: "2026-06-12",
        priority: "High",
        status: "in_progress",
        avatar:
          "/images/ui-prototype/2569234.jpg",
      },
      {
        id: "t2",
        title: "Write release notes",
        project: "Mobile App QA",
        assignee: "Jordan",
        dueDate: "2026-06-10",
        priority: "Medium",
        status: "todo",
        avatar:
          "/images/ui-prototype/2569234.jpg",
      },
      {
        id: "t3",
        title: "Deploy landing patch",
        project: "Website Relaunch",
        assignee: "Sam",
        dueDate: "2026-06-08",
        priority: "Low",
        status: "done",
        avatar:
          "/images/ui-prototype/2569234.jpg",
      },
    ]
    const visibleTasks = useMemo(() => {
      const filtered = tasks.filter((task) => {
        const matchesSearch = task.title.toLowerCase().includes(searchText.toLowerCase())
        const matchesStatus = statusFilter === "all" ? true : task.status === statusFilter
        return matchesSearch && matchesStatus
      })

      if (sortBy === "priority") {
        const priorityOrder: Record<string, number> = { High: 0, Medium: 1, Low: 2 }
        return [...filtered].sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority])
      }

      if (sortBy === "updated") {
        return [...filtered].reverse()
      }

      return [...filtered].sort((a, b) => a.dueDate.localeCompare(b.dueDate))
    }, [searchText, sortBy, statusFilter])
    const clearFilters = () => {
      setSearchText("")
      setStatusFilter("all")
      setSortBy("due")
    }
  return (
   <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="mx-auto flex w-full max-w-6xl min-w-0 flex-col gap-6 px-4 py-4 md:px-6">
          <section className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {metrics.map((metric) => (
      <Card key={metric.label} className="border-border">
      <CardHeader className="pb-2">
      <CardTitle className="text-sm font-medium text-muted-foreground">{metric.label}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
      <p className="text-2xl font-semibold text-foreground">{metric.value}</p>
      <StatusBadge status={metric.status} />
      </CardContent>
      </Card>
      ))}
      </div>

      <div className="flex flex-wrap gap-2">
      <Button type="button" onClick={() => window.alert("Create Project")}> 
      <Plus className="mr-2 h-4 w-4" />
      Create Project
      </Button>
      <Button type="button" variant="outline" onClick={() => window.alert("Add Task")}> 
      <ListPlus className="mr-2 h-4 w-4" />
      Add Task
      </Button>
      </div>
      </section>
  <section className="space-y-4">
      <div className="flex flex-col gap-3 md:flex-row md:items-center">
      <Input
      value={searchText}
      onChange={(event) => setSearchText(event.target.value)}
      placeholder="Search tasks"
      className="md:max-w-sm"
      />
      <Select value={statusFilter} onValueChange={setStatusFilter}>
      <SelectTrigger className="md:w-44">
      <SelectValue placeholder="Status" />
      </SelectTrigger>
      <SelectContent className="bg-popover text-popover-foreground">
      <SelectItem value="all">All</SelectItem>
      <SelectItem value="todo">To Do</SelectItem>
      <SelectItem value="in_progress">In Progress</SelectItem>
      <SelectItem value="done">Done</SelectItem>
      </SelectContent>
      </Select>
      <Select value={sortBy} onValueChange={setSortBy}>
      <SelectTrigger className="md:w-52">
      <SelectValue placeholder="Sort by" />
      </SelectTrigger>
      <SelectContent className="bg-popover text-popover-foreground">
      <SelectItem value="due">Due Date</SelectItem>
      <SelectItem value="priority">Priority</SelectItem>
      <SelectItem value="updated">Recently Updated</SelectItem>
      </SelectContent>
      </Select>
      <Button type="button" variant="ghost" onClick={clearFilters}>Clear</Button>
      </div>

      <Card className="border-border">
      <CardHeader>
      <CardTitle className="text-base">Assigned tasks</CardTitle>
      </CardHeader>
      <CardContent>
      <div className="overflow-x-auto">
      <Table>
      <TableHeader>
      <TableRow>
      <TableHead>Task</TableHead>
      <TableHead>Project</TableHead>
      <TableHead>Assignee</TableHead>
      <TableHead>Due Date</TableHead>
      <TableHead>Priority</TableHead>
      <TableHead>Status</TableHead>
      <TableHead></TableHead>
      </TableRow>
      </TableHeader>
      <TableBody>
      {visibleTasks.map((task) => (
      <TableRow key={task.id}>
      <TableCell>{task.title}</TableCell>
      <TableCell>{task.project}</TableCell>
      <TableCell>
      <div className="flex items-center gap-2">
      <Avatar className="h-7 w-7">
      <AvatarImage src={task.avatar} alt={task.assignee} />
      <AvatarFallback>{task.assignee.slice(0, 2)}</AvatarFallback>
      </Avatar>
      <span>{task.assignee}</span>
      </div>
      </TableCell>
      <TableCell>{task.dueDate}</TableCell>
      <TableCell>{task.priority}</TableCell>
      <TableCell>
      <StatusBadge status={task.status} />
      </TableCell>
      <TableCell>
      <Button type="button" size="sm" variant="outline" onClick={() => window.alert(`Open ${task.title}`)}>
      Open
      </Button>
      </TableCell>
      </TableRow>
      ))}
      </TableBody>
      </Table>
      </div>
      </CardContent>
      </Card>
      </section>
      </div>
    </div>
  );
}