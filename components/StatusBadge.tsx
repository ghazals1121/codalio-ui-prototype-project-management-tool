import { Badge } from "./ui/badge";

function getStatusMeta(status: string): { label: string; variant: "default" | "secondary" | "outline" | "destructive" } {
  const key = status.toLowerCase().replaceAll(" ", "_")

  if (key === "in_progress") {
    return { label: "In Progress", variant: "default" }
  }

  if (key === "done" || key === "completed") {
    return { label: "Done", variant: "outline" }
  }

  if (key === "overdue" || key === "at_risk") {
    return { label: "Overdue", variant: "destructive" }
  }

  return { label: key.replaceAll("_", " "), variant: "secondary" }
}

export default function StatusBadge({ status }: { status: string }) {
  const { label, variant } = getStatusMeta(status)

  return <Badge variant={variant} className="capitalize">{label}</Badge>
}