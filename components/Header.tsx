import { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Button } from "./ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "./ui/dropdown-menu";
import { Input } from "./ui/input";
import { Bell, Plus, Search } from "lucide-react";
export default function Header() {
  const [searchValue, setSearchValue] = useState("")
  const [unreadCount, setUnreadCount] = useState(3)

  const handleQuickAdd = () => {
    if (searchValue.trim().length > 0) {
      window.alert(`Quick add opened with: ${searchValue}`)
      return
    }

    window.alert("Quick add opened")
  }

  const handleOpenNotifications = () => {
    setUnreadCount(0)
  }

  return (
    <header className="flex w-full min-w-0 items-center justify-between gap-3">
      <div className="relative w-full max-w-md min-w-0">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={searchValue}
          onChange={(event) => setSearchValue(event.target.value)}
          placeholder="Search projects or tasks"
          className="pl-9"
          aria-label="Search"
        />
      </div>

      <div className="flex items-center gap-2">
        <Button type="button" variant="outline" size="sm" onClick={handleQuickAdd}>
          <Plus className="mr-2 h-4 w-4" />
          Quick Add
        </Button>

        <Button type="button" variant="ghost" size="icon" className="relative" onClick={handleOpenNotifications}>
          <Bell className="h-4 w-4" />
          {unreadCount > 0 ? (
            <span className="absolute right-1 top-1 inline-flex h-2.5 w-2.5 rounded-full bg-destructive" />
          ) : null}
          <span className="sr-only">Notifications</span>
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button type="button" variant="ghost" size="icon" className="rounded-full">
              <Avatar className="h-8 w-8">
                <AvatarImage
                  src="/images/ui-prototype/2569234.jpg"
                  alt="Profile"
                />
                <AvatarFallback>PF</AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="bg-popover text-popover-foreground">
            <DropdownMenuItem onClick={() => window.alert("Open profile")}>Profile</DropdownMenuItem>
            <DropdownMenuItem onClick={() => window.alert("Open settings")}>Settings</DropdownMenuItem>
            <DropdownMenuItem onClick={() => window.alert("Logged out")}>Log out</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}