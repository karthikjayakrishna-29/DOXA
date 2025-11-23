import { useState, useEffect, createContext, useContext } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SidebarProvider } from "@/components/ui/sidebar";
import { AdminSidebar } from "@/components/AdminSidebar";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate, Outlet } from "react-router-dom";
import Index from "./pages/Index";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import Create from "./pages/Create";
import Events from "./pages/Events";
import Profile from "./pages/Profile";
import Explore from "./pages/Explore";
import StudyMaterial from "./pages/StudyMaterial";
import Internships from "./pages/Internships";
import Workshops from "./pages/Workshops";
import OtherContent from "./pages/OtherContent";
import Settings from "./pages/settings";
import UserProfile from "./pages/Userprofile";
import TrendingTopic from "./pages/TrendingTopic";
import AdminPosts from "./pages/Posts";
import AdminEvents from "./pages/Events copy";
import AdminDashboard from "./pages/Dashboard copy";
import AdminIndex from "./pages/Index copy";
import AdminInternships from "./pages/Internships copy";
import AdminNews from "./pages/News";
import AdminCreatePost from "./pages/CreatePost";
import AdminCreateEvent from "./pages/CreateEvent";
import AdminCreateNews from "./pages/CreateNews";
import AdminCreateInternship from "./pages/CreateInternship";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

// Auth Context to manage auth state globally
interface AuthContextType
{
  isAuthenticated: boolean;
  isAdmin: boolean;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType>({
  isAuthenticated: false,
  isAdmin: false,
  isLoading: true,
});

export const useAuth = () => useContext(AuthContext);

// Auth Provider Component
const AuthProvider = ({ children }: { children: React.ReactNode }) =>
{
  const [authState, setAuthState] = useState<AuthContextType>({
    isAuthenticated: false,
    isAdmin: false,
    isLoading: true,
  });

  useEffect(() =>
  {
    // Check auth status from localStorage
    const isAuthenticated = localStorage.getItem("isAuthenticated") === "true";
    const isAdmin = localStorage.getItem("isAdmin") === "true";

    setAuthState({
      isAuthenticated,
      isAdmin,
      isLoading: false,
    });
  }, []);

  return (
    <AuthContext.Provider value={authState}>
      {children}
    </AuthContext.Provider>
  );
};

// Loading Component
const LoadingScreen = () => (
  <div className="flex items-center justify-center min-h-screen bg-background">
    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
  </div>
);

// Layout wrapper for Admin routes
const AdminLayout = () =>
{
  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        <AdminSidebar />
        <main className="flex-1 p-8 overflow-auto bg-background">
          <Outlet />
        </main>
      </div>
    </SidebarProvider>
  );
};

// Protected Route that checks auth and redirects based on role
const ProtectedRoute = () =>
{
  const { isAuthenticated, isAdmin, isLoading } = useAuth();

  // Show loading while checking auth
  if (isLoading)
  {
    return <LoadingScreen />;
  }

  if (!isAuthenticated)
  {
    return <Navigate to="/login" replace />;
  }

  // If admin, wrap with AdminLayout
  if (isAdmin)
  {
    return <AdminLayout />;
  }

  // Regular user - just render the outlet
  return <Outlet />;
};

// Component to handle role-based rendering within protected routes
const RoleBasedRoute = ({
  adminElement,
  userElement
}: {
  adminElement: React.ReactNode;
  userElement: React.ReactNode;
}) =>
{
  const { isAdmin, isLoading } = useAuth();

  if (isLoading)
  {
    return <LoadingScreen />;
  }

  return <>{isAdmin ? adminElement : userElement}</>;
};

// Admin Only Route - redirects regular users
const AdminOnlyRoute = ({ children }: { children: React.ReactNode }) =>
{
  const { isAdmin, isLoading } = useAuth();

  if (isLoading)
  {
    return <LoadingScreen />;
  }

  if (!isAdmin)
  {
    return <Navigate to="/dashboard" replace />;
  }

  return <>{children}</>;
};

// User Only Route - redirects admins
const UserOnlyRoute = ({ children }: { children: React.ReactNode }) =>
{
  const { isAdmin, isLoading } = useAuth();

  if (isLoading)
  {
    return <LoadingScreen />;
  }

  if (isAdmin)
  {
    return <Navigate to="/dashboard" replace />;
  }

  return <>{children}</>;
};

const AppRoutes = () =>
{
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Index />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      {/* Protected Routes */}
      <Route element={<ProtectedRoute />}>
        {/* Routes with different components for admin/user */}
        <Route
          path="/dashboard"
          element={
            <RoleBasedRoute
              adminElement={<AdminDashboard />}
              userElement={<Dashboard />}
            />
          }
        />
        <Route
          path="/events"
          element={
            <RoleBasedRoute
              adminElement={<AdminEvents />}
              userElement={<Events />}
            />
          }
        />
        <Route
          path="/internships"
          element={
            <RoleBasedRoute
              adminElement={<AdminInternships />}
              userElement={<Internships />}
            />
          }
        />

        {/* Admin-only routes */}
        <Route path="/posts" element={<AdminOnlyRoute><AdminPosts /></AdminOnlyRoute>} />
        <Route path="/posts/create" element={<AdminOnlyRoute><AdminCreatePost /></AdminOnlyRoute>} />
        <Route path="/events/create" element={<AdminOnlyRoute><AdminCreateEvent /></AdminOnlyRoute>} />
        <Route path="/news" element={<AdminOnlyRoute><AdminNews /></AdminOnlyRoute>} />
        <Route path="/news/create" element={<AdminOnlyRoute><AdminCreateNews /></AdminOnlyRoute>} />
        <Route path="/internships/create" element={<AdminOnlyRoute><AdminCreateInternship /></AdminOnlyRoute>} />

        {/* User-only routes */}
        <Route path="/create" element={<UserOnlyRoute><Create /></UserOnlyRoute>} />
        <Route path="/profile" element={<UserOnlyRoute><Profile /></UserOnlyRoute>} />
        <Route path="/profile/:userId" element={<UserOnlyRoute><UserProfile /></UserOnlyRoute>} />
        <Route path="/explore" element={<UserOnlyRoute><Explore /></UserOnlyRoute>} />
        <Route path="/study-material" element={<UserOnlyRoute><StudyMaterial /></UserOnlyRoute>} />
        <Route path="/workshops" element={<UserOnlyRoute><Workshops /></UserOnlyRoute>} />
        <Route path="/other" element={<UserOnlyRoute><OtherContent /></UserOnlyRoute>} />
        <Route path="/settings" element={<UserOnlyRoute><Settings /></UserOnlyRoute>} />
        <Route path="/trending" element={<UserOnlyRoute><TrendingTopic /></UserOnlyRoute>} />
      </Route>

      {/* 404 - Catch all */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

const App = () =>
{
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <AuthProvider>
            <AppRoutes />
          </AuthProvider>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;