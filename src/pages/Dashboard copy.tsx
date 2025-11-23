import { FileText, Calendar, Newspaper, Briefcase } from "lucide-react";
import { StatCard } from "@/components/StatCard";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();

  const stats = [
    { icon: FileText, label: "Total Posts", value: 0, color: "bg-blue-500/10 text-blue-500" },
    { icon: Calendar, label: "Events", value: 0, color: "bg-purple-500/10 text-purple-500" },
    { icon: Newspaper, label: "News", value: 0, color: "bg-pink-500/10 text-pink-500" },
    { icon: Briefcase, label: "Internships", value: 0, color: "bg-green-500/10 text-green-500" },
  ];

  const quickActions = [
    { label: "Dashboard", icon: "📊", path: "/" },
    { label: "Posts", icon: "📝", path: "/posts" },
    { label: "Events", icon: "📅", path: "/events" },
    { label: "News", icon: "📰", path: "/news" },
    { label: "Internships", icon: "💼", path: "/internships" },
  ];

  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-br from-primary/20 via-primary/10 to-background rounded-2xl p-8">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center">
            <span className="text-3xl">👨‍💼</span>
          </div>
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Welcome, Admin</h1>
            <p className="text-muted-foreground">Manage your college content</p>
          </div>
        </div>
      </div>

      <div>
        <h2 className="text-xl font-semibold text-foreground mb-4">Statistics</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <StatCard key={index} {...stat} />
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-xl font-semibold text-foreground mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {quickActions.map((action, index) => (
            <Button
              key={index}
              variant="outline"
              className="h-24 flex flex-col items-center justify-center gap-2 hover:bg-accent"
              onClick={() => navigate(action.path)}
            >
              <span className="text-2xl">{action.icon}</span>
              <span className="text-sm font-medium">{action.label}</span>
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
