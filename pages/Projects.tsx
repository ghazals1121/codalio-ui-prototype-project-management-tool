import React from "react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Progress } from "../components/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import StatusBadge from "../components/StatusBadge";

import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

export default function Projects() {
    const [searchText, setSearchText] = useState("")
    const [statusFilter, setStatusFilter] = useState("all")
    const [projects] = useState([
      { id: "p-101", name: "Website Relaunch", owner: "Maya", dueDate: "Jun 24", completion: 68, status: "active" },
      { id: "p-102", name: "Mobile App QA", owner: "Dylan", dueDate: "Jun 12", completion: 34, status: "at_risk" },
      { id: "p-103", name: "Onboarding Refresh", owner: "Nora", dueDate: "Jul 02", completion: 100, status: "completed" },
    ])
    const filteredProjects = useMemo(() => {
      return projects.filter((project) => {
        const matchesText = project.name.toLowerCase().includes(searchText.toLowerCase())
        const matchesStatus = statusFilter === "all" ? true : project.status === statusFilter
        return matchesText && matchesStatus
      })
    }, [projects, searchText, statusFilter])
    const handleCreateProject = () => {
      window.alert("Project creation flow opened")
    }
  return (
   <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="mx-auto flex w-full max-w-6xl min-w-0 flex-col gap-6 px-4 py-4 md:px-6">
          <section className="space-y-4">
      <div className="flex flex-col gap-3 md:flex-row md:items-center">
      <Input
      value={searchText}
      onChange={(event) => setSearchText(event.target.value)}
      placeholder="Search projects"
      className="md:max-w-sm"
      />
      <Select value={statusFilter} onValueChange={setStatusFilter}>
      <SelectTrigger className="md:w-52">
      <SelectValue placeholder="Filter status" />
      </SelectTrigger>
      <SelectContent className="bg-popover text-popover-foreground">
      <SelectItem value="all">All</SelectItem>
      <SelectItem value="active">Active</SelectItem>
      <SelectItem value="at_risk">At Risk</SelectItem>
      <SelectItem value="completed">Completed</SelectItem>
      </SelectContent>
      </Select>
      <Button type="button" className="md:ml-auto" onClick={handleCreateProject}>Create Project</Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {filteredProjects.map((project) => (
      <Card key={project.id} className="border-border">
      <CardHeader>
      <CardTitle className="text-base">{project.name}</CardTitle>
      <CardDescription>Owner: {project.owner}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
      <div className="flex items-center justify-between text-sm">
      <span className="text-muted-foreground">Due</span>
      <span>{project.dueDate}</span>
      </div>
      <Progress value={project.completion} />
      <div className="flex items-center justify-between">
      <StatusBadge status={project.status} />
      <div className="flex items-center gap-2">
      <Button asChild size="sm" variant="outline">
      <Link to={`/projects/${project.id}`}>View</Link>
      </Button>
      <Button asChild size="sm">
      <Link to={`/projects/${project.id}`}>Add Task</Link>
      </Button>
      </div>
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