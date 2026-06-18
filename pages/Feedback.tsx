import React from "react";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";
import { Textarea } from "../components/ui/textarea";

import { FormEvent, useState } from "react";

export default function Feedback() {
    const [category, setCategory] = useState("feature")
    const [message, setMessage] = useState("")
    const [rating, setRating] = useState("4")
    const [history, setHistory] = useState([
      { id: "1", date: "2026-05-11", category: "bug", status: "Open", summary: "Notification badge count mismatch" },
      { id: "2", date: "2026-05-08", category: "feature", status: "Reviewed", summary: "Need task templates per project" },
    ])
    const handleSubmit = (event: FormEvent) => {
      event.preventDefault()

      if (!message.trim()) {
        return
      }

      setHistory((prev) => [
        {
          id: `${prev.length + 1}`,
          date: "Today",
          category,
          status: "Open",
          summary: message.slice(0, 42),
        },
        ...prev,
      ])
      setMessage("")
      setRating("4")
    }
  return (
   <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="mx-auto flex w-full max-w-6xl min-w-0 flex-col gap-6 px-4 py-4 md:px-6">
          <section className="grid gap-4">
      <Card className="max-w-2xl border-border">
      <CardHeader>
      <CardTitle>Share feedback</CardTitle>
      <CardDescription>Tell us what works and what could improve.</CardDescription>
      </CardHeader>
      <CardContent>
      <form className="space-y-4" onSubmit={handleSubmit}>
      <div className="grid gap-2">
      <Label htmlFor="category">Category</Label>
      <Select value={category} onValueChange={setCategory}>
      <SelectTrigger id="category">
      <SelectValue placeholder="Select category" />
      </SelectTrigger>
      <SelectContent className="bg-popover text-popover-foreground">
      <SelectItem value="bug">Bug report</SelectItem>
      <SelectItem value="feature">Feature request</SelectItem>
      <SelectItem value="ux">UX feedback</SelectItem>
      </SelectContent>
      </Select>
      </div>
      <div className="grid gap-2">
      <Label htmlFor="message">Message</Label>
      <Textarea
      id="message"
      value={message}
      onChange={(event) => setMessage(event.target.value)}
      placeholder="What should we improve?"
      />
      </div>
      <div className="grid gap-2">
      <Label htmlFor="rating">Rating (1-5)</Label>
      <Input
      id="rating"
      type="number"
      min={1}
      max={5}
      value={rating}
      onChange={(event) => setRating(event.target.value)}
      />
      </div>
      <Button type="submit">Send Feedback</Button>
      </form>
      </CardContent>
      </Card>

      <Card className="border-border">
      <CardHeader>
      <CardTitle>Recent submissions</CardTitle>
      </CardHeader>
      <CardContent>
      <div className="overflow-x-auto">
      <Table>
      <TableHeader>
      <TableRow>
      <TableHead>Date</TableHead>
      <TableHead>Category</TableHead>
      <TableHead>Status</TableHead>
      <TableHead>Summary</TableHead>
      </TableRow>
      </TableHeader>
      <TableBody>
      {history.map((item) => (
      <TableRow key={item.id}>
      <TableCell>{item.date}</TableCell>
      <TableCell className="capitalize">{item.category}</TableCell>
      <TableCell>
      <Badge variant={item.status === "Open" ? "secondary" : "outline"}>{item.status}</Badge>
      </TableCell>
      <TableCell>{item.summary}</TableCell>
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