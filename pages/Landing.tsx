import React from "react";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";

import { BarChart3, FolderKanban, Users } from "lucide-react";
import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="mx-auto flex w-full max-w-6xl min-w-0 flex-col gap-8 px-4 py-6 md:px-6">
          <section className="grid gap-6 rounded-xl border border-border bg-card p-6 md:grid-cols-2 md:p-10">
      <div className="flex flex-col justify-center">
      <Badge className="mb-3 w-fit" variant="secondary">ProjectFlow PM</Badge>
      <h1 className="text-3xl font-bold tracking-tight text-foreground md:text-5xl">
      Plan, assign, and deliver work with less chaos.
      </h1>
      <p className="mt-3 max-w-2xl text-muted-foreground">
      ProjectFlow helps managers and teammates stay aligned from kickoff to done.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
      <Button asChild>
      <Link to="/signup">Get Started</Link>
      </Button>
      <Button asChild variant="outline">
      <Link to="/dashboard">View Dashboard</Link>
      </Button>
      </div>
      <ul className="mt-5 space-y-2 text-sm text-muted-foreground">
      <li>• Task status tracking</li>
      <li>• Mentions and comments</li>
      <li>• Real-time notifications</li>
      </ul>
      </div>

      <Card className="overflow-hidden border-border shadow-sm">
      <img
      src="/images/ui-prototype/2569234.jpg"
      alt="Collaborative team"
      className="h-full w-full object-cover"
      />
      </Card>
      </section>
  <section className="space-y-4">
      <h2 className="text-2xl font-semibold text-foreground">Built for fast-moving teams</h2>
      <div className="grid gap-4 md:grid-cols-3">
      <Card className="border-border bg-card">
      <CardHeader>
      <BarChart3 className="h-5 w-5 text-primary" />
      <CardTitle className="text-base">Smart dashboards</CardTitle>
      <CardDescription>Filter by status, sort by due dates, and spot blockers quickly.</CardDescription>
      </CardHeader>
      </Card>
      <Card className="border-border bg-card">
      <CardHeader>
      <FolderKanban className="h-5 w-5 text-primary" />
      <CardTitle className="text-base">Project workspaces</CardTitle>
      <CardDescription>Keep tasks, comments, and settings together per project.</CardDescription>
      </CardHeader>
      </Card>
      <Card className="border-border bg-card">
      <CardHeader>
      <Users className="h-5 w-5 text-primary" />
      <CardTitle className="text-base">Collaborative updates</CardTitle>
      <CardDescription>Assign ownership, mention teammates, and track progress live.</CardDescription>
      </CardHeader>
      </Card>
      </div>
      </section>
  <section className="space-y-4">
      <h2 className="text-2xl font-semibold text-foreground">How it works</h2>
      <div className="grid gap-4 md:grid-cols-3">
      <Card className="border-border bg-card">
      <CardContent className="space-y-3 p-5">
      <Badge>Step 1</Badge>
      <h3 className="font-medium text-foreground">Create a project</h3>
      <p className="text-sm text-muted-foreground">Define goals and timelines.</p>
      </CardContent>
      </Card>
      <Card className="border-border bg-card">
      <CardContent className="space-y-3 p-5">
      <Badge>Step 2</Badge>
      <h3 className="font-medium text-foreground">Add and assign tasks</h3>
      <p className="text-sm text-muted-foreground">Set due dates, priority, and owners.</p>
      </CardContent>
      </Card>
      <Card className="border-border bg-card">
      <CardContent className="space-y-3 p-5">
      <Badge>Step 3</Badge>
      <h3 className="font-medium text-foreground">Track and collaborate</h3>
      <p className="text-sm text-muted-foreground">Update status, comment, and mention teammates.</p>
      </CardContent>
      </Card>
      </div>
      </section>
  <section className="rounded-xl bg-primary p-8 text-center text-primary-foreground">
      <h2 className="text-2xl font-semibold">Start your first project today</h2>
      <p className="mt-2 text-primary-foreground/90">Get your team aligned in minutes.</p>
      <Button asChild variant="secondary" className="mt-5">
      <Link to="/signup">Create Account</Link>
      </Button>
      </section>
      </div>
    </div>
  );
}