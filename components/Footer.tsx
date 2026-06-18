import { Link } from "react-router-dom";
import { Button } from "./ui/button";
import { Separator } from "./ui/separator";
export default function Footer() {
  return (
    <footer className="mt-auto w-full border-t border-border bg-card px-4 py-3 text-sm text-muted-foreground">
      <div className="flex w-full min-w-0 flex-wrap items-center justify-between gap-3">
        <p>© ProjectFlow</p>
        <div className="flex items-center gap-2">
          <Button asChild variant="ghost" size="sm">
            <Link to="/feedback">Help</Link>
          </Button>
          <Separator orientation="vertical" className="h-4" />
          <Button asChild variant="ghost" size="sm">
            <Link to="/auth">Privacy</Link>
          </Button>
        </div>
      </div>
    </footer>
  )
}