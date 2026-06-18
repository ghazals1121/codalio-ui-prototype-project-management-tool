import React from "react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";

import { FormEvent, useState } from "react";
import { Link } from "react-router-dom";

export default function Signup() {
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [organization, setOrganization] = useState("11-50")
    const handleSubmit = (event: FormEvent) => {
      event.preventDefault()
      window.alert(`Account created for ${name || "new user"}`)
    }
  return (
   <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="mx-auto flex w-full max-w-5xl min-w-0 flex-col gap-6 px-4 py-4 md:px-6">
          <section className="flex w-full min-w-0 justify-center py-8">
      <Card className="w-full max-w-md border-border">
      <CardHeader>
      <CardTitle>Create your account</CardTitle>
      <CardDescription>Set up your workspace in under a minute.</CardDescription>
      </CardHeader>
      <CardContent>
      <form className="space-y-4" onSubmit={handleSubmit}>
      <div className="grid gap-2">
      <Label htmlFor="name">Full name</Label>
      <Input id="name" value={name} onChange={(event) => setName(event.target.value)} required />
      </div>
      <div className="grid gap-2">
      <Label htmlFor="email">Email</Label>
      <Input id="email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
      </div>
      <div className="grid gap-2">
      <Label htmlFor="password">Password</Label>
      <Input id="password" type="password" value={password} onChange={(event) => setPassword(event.target.value)} required />
      </div>
      <div className="grid gap-2">
      <Label>Organization size</Label>
      <Select value={organization} onValueChange={setOrganization}>
      <SelectTrigger>
      <SelectValue placeholder="Select team size" />
      </SelectTrigger>
      <SelectContent className="bg-popover text-popover-foreground">
      <SelectItem value="1-10">1-10</SelectItem>
      <SelectItem value="11-50">11-50</SelectItem>
      <SelectItem value="51-200">51-200</SelectItem>
      <SelectItem value="200+">200+</SelectItem>
      </SelectContent>
      </Select>
      </div>
      <div className="space-y-2 pt-2">
      <Button type="submit" className="w-full">Create Account</Button>
      <Button asChild variant="link" className="w-full">
      <Link to="/login">Already have an account? Log In</Link>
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