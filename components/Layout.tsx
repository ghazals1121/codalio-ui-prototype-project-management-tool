import { Bell, FolderKanban, LayoutDashboard, MessageSquare, Plus, ShieldCheck } from "lucide-react";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "./ui/breadcrumb";
import { Button } from "./ui/button";
import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarHeader, SidebarInset, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider, SidebarTrigger } from "./ui/sidebar";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import Footer from "./Footer"
import Header from "./Header"
const primaryNavItems = [
  { label: "Auth", route: "/auth", icon: ShieldCheck },
  { label: "Dashboard", route: "/dashboard", icon: LayoutDashboard },
  { label: "Projects", route: "/projects", icon: FolderKanban },
  { label: "Notifications", route: "/notifications", icon: Bell },
  { label: "Feedback", route: "/feedback", icon: MessageSquare },
]

const mobileTabs = [
  { label: "Dashboard", route: "/dashboard", icon: LayoutDashboard },
  { label: "Projects", route: "/projects", icon: FolderKanban },
  { label: "Notifications", route: "/notifications", icon: Bell },
]

export default function Layout() {
  const location = useLocation()
  const navigate = useNavigate()

  const pathParts = location.pathname.split("/").filter(Boolean)

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full min-w-0 bg-background text-foreground">
        <Sidebar variant="inset" collapsible="icon">
          <SidebarHeader className="border-b border-sidebar-border">
            <div className="px-2 py-2 text-sm font-semibold tracking-wide">Project Management Tool</div>
          </SidebarHeader>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupContent>
                <SidebarMenu>
                  {primaryNavItems.map((item) => (
                    <SidebarMenuItem key={item.route}>
                      <SidebarMenuButton asChild isActive={location.pathname === item.route} tooltip={item.label}>
                        <NavLink to={item.route}>
                          <item.icon className="h-4 w-4" />
                          <span>{item.label}</span>
                        </NavLink>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>

        <SidebarInset className="min-w-0">
          <div className="sticky top-0 z-30 border-b border-border bg-background/95 px-4 py-3 backdrop-blur md:px-6">
            <div className="flex w-full min-w-0 items-center justify-between gap-3">
              <div className="flex min-w-0 items-center gap-2">
                <SidebarTrigger />
                <div className="hidden md:block">
                  <Breadcrumb>
                    <BreadcrumbList>
                      <BreadcrumbItem>
                        <BreadcrumbLink asChild>
                          <NavLink to="/dashboard">ProjectFlow PM</NavLink>
                        </BreadcrumbLink>
                      </BreadcrumbItem>
                      {pathParts.map((part, index) => {
                        const to = `/${pathParts.slice(0, index + 1).join("/")}`
                        const label = part
                          .replaceAll("-", " ")
                          .replaceAll("_", " ")
                          .replace(/\b\w/g, (char) => char.toUpperCase())
                        const isLast = index === pathParts.length - 1

                        return (
                          <div key={to} className="flex items-center gap-2">
                            <BreadcrumbSeparator />
                            <BreadcrumbItem>
                              {isLast ? (
                                <BreadcrumbPage>{label}</BreadcrumbPage>
                              ) : (
                                <BreadcrumbLink asChild>
                                  <NavLink to={to}>{label}</NavLink>
                                </BreadcrumbLink>
                              )}
                            </BreadcrumbItem>
                          </div>
                        )
                      })}
                    </BreadcrumbList>
                  </Breadcrumb>
                </div>
              </div>

              <Button type="button" size="sm" onClick={() => navigate("/projects") }>
                <Plus className="mr-2 h-4 w-4" />
                Create Project
              </Button>
            </div>

            <div className="mt-3">
              <Header />
            </div>
          </div>

          <div className="w-full min-w-0 flex-1 px-4 py-4 pb-20 md:px-6 md:pb-6">
            <Outlet />
          </div>

          <Footer />

          <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-border bg-card px-3 py-2 md:hidden">
            <ul className="grid grid-cols-3 gap-2">
              {mobileTabs.map((tab) => {
                const isActive = location.pathname.startsWith(tab.route)

                return (
                  <li key={tab.route}>
                    <Button
                      type="button"
                      variant={isActive ? "default" : "ghost"}
                      size="sm"
                      className="h-9 w-full"
                      onClick={() => navigate(tab.route)}
                    >
                      <tab.icon className="mr-1 h-4 w-4" />
                      {tab.label}
                    </Button>
                  </li>
                )
              })}
            </ul>
          </nav>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}