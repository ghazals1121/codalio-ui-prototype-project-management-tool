import React from "react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Separator } from "../components/ui/separator";

import { Link } from "react-router-dom";

export default function Auth() {
  return (
    <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="mx-auto flex w-full max-w-5xl min-w-0 flex-col gap-6 px-4 py-4 md:px-6">
          <section className="flex w-full min-w-0 justify-center py-10">
      <Card className="w-full max-w-md border-border bg-card shadow-sm">
      <CardHeader>
      <CardTitle>Welcome to ProjectFlow</CardTitle>
      <CardDescription>Choose how you want to continue.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
      <Button asChild className="w-full">
      <Link to="/login">Log In</Link>
      </Button>
      <Button asChild variant="outline" className="w-full">
      <Link to="/signup">Sign Up</Link>
      </Button>
      <Separator />
      <p className="text-center text-sm text-muted-foreground">Use your workspace credentials to continue.</p>
      </CardContent>
      </Card>
      </section>
      </div>
    </div>
  );
}