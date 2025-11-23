import { LayoutDashboard, FileText, Calendar, Newspaper, Briefcase, LogOut } from "lucide-react";
import { NavLink } from "@/components/NavLink";
import
{
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarHeader,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { useCallback } from "react";
import { useNavigate } from "react-router";

const menuItems = [
  { title: "Dashboard", url: "/", icon: LayoutDashboard },
  { title: "Posts", url: "/posts", icon: FileText },
  { title: "Events", url: "/events", icon: Calendar },
  { title: "News", url: "/news", icon: Newspaper },
  { title: "Internships", url: "/internships", icon: Briefcase },
];

export function AdminSidebar()
{
  const navigate = useNavigate();
  const onHandleLogout = useCallback(() =>
  {
    navigate("/login");
    localStorage.removeItem("isAuthenticated");
    localStorage.removeItem("isAdmin");
  }, [])

  return (
    <Sidebar className="border-r border-border">
      <SidebarHeader className="p-6">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
            <span className="text-2xl">🎓</span>
          </div>
          <div>
            <h2 className="font-bold text-lg text-foreground">DOXA</h2>
            <p className="text-xs text-muted-foreground">Admin Panel</p>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink
                      to={item.url}
                      end
                      className="flex items-center gap-3 px-3 py-2 rounded-lg transition-colors hover:bg-accent"
                      activeClassName="bg-primary/10 text-primary font-medium"
                    >
                      <item.icon className="h-5 w-5" />
                      <span>{item.title}</span>
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-4">
        <button onClick={onHandleLogout} className="flex items-center gap-3 px-3 py-2 rounded-lg transition-colors hover:bg-accent text-muted-foreground w-full">
          <LogOut className="h-5 w-5" />
          <span>Logout</span>
        </button>
      </SidebarFooter>
    </Sidebar>
  );
}
