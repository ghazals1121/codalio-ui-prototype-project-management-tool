import React from "react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Checkbox } from "../components/ui/checkbox";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";

import { FormEvent, useState } from "react";
import { Link } from "react-router-dom";

export default function Login() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [rememberMe, setRememberMe] = useState(true)
    const handleSubmit = (event: FormEvent) => {
      event.preventDefault()
      window.alert(`Logged in as ${email || "user"}`)
    }
  return (
   <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="mx-auto flex w-full max-w-5xl min-w-0 flex-col gap-6 px-4 py-4 md:px-6">
          <section className="flex w-full min-w-0 justify-center py-8">
      <Card className="w-full max-w-md border-border">
      <CardHeader>
      <CardTitle>Log in</CardTitle>
      <CardDescription>Welcome back to ProjectFlow.</CardDescription>
      </CardHeader>
      <CardContent>
      <form className="space-y-4" onSubmit={handleSubmit}>
      <div className="grid gap-2">
      <Label htmlFor="email">Email</Label>
      <Input id="email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
      </div>
      <div className="grid gap-2">
      <Label htmlFor="password">Password</Label>
      <Input
      id="password"
      type="password"
      value={password}
      onChange={(event) => setPassword(event.target.value)}
      required
      />
      </div>
      <div className="flex items-center gap-2">
      <Checkbox id="remember" checked={rememberMe} onCheckedChange={(checked) => setRememberMe(Boolean(checked))} />
      <Label htmlFor="remember">Remember me</Label>
      </div>
      <div className="space-y-2 pt-2">
      <Button type="submit" className="w-full">Log In</Button>
      <Button asChild variant="link" className="w-full">
      <Link to="/signup">Need an account? Sign Up</Link>
      </Button>
      </div>
      </form>
      </CardContent>
      </Card>
      </section>
      </div>
    </div>
  );
}