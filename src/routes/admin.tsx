import { createFileRoute, Link, Outlet, useNavigate, useRouterState } from "@tanstack/react-router";
import {
  LayoutDashboard,
  Package,
  Tags,
  ShoppingCart,
  Users,
  Star,
  Tag,
  Settings,
  LogOut,
  Store,
  Menu,
  ExternalLink,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { adminLogoutServerFn } from "@/api/admin-actions";

export const Route = createFileRoute("/admin")({
  component: AdminLayout,
});

const navItems = [
  { to: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/admin/products", label: "Products", icon: Package },
  { to: "/admin/categories", label: "Categories", icon: Tags },
  { to: "/admin/orders", label: "Orders", icon: ShoppingCart },
  { to: "/admin/customers", label: "Customers", icon: Users },
  { to: "/admin/reviews", label: "Reviews", icon: Star },
  { to: "/admin/coupons", label: "Coupons", icon: Tag },
  { to: "/admin/settings", label: "Settings", icon: Settings },
];

function AdminLayout() {
  const navigate = useNavigate();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isLoginPage = pathname === "/admin/login";

  const [admin, setAdmin] = useState<{ name: string; email: string; role: string } | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (isLoginPage) return;
    const token = localStorage.getItem("jp-admin-token");
    const adminData = localStorage.getItem("jp-admin-data");
    if (!token || !adminData) {
      navigate({ to: "/admin/login" });
      return;
    }
    try {
      setAdmin(JSON.parse(adminData));
    } catch {
      navigate({ to: "/admin/login" });
    }
  }, [navigate, isLoginPage]);

  const handleLogout = async () => {
    const token = localStorage.getItem("jp-admin-token") || "";
    try {
      await adminLogoutServerFn({ data: token });
    } catch {
      /* ignore */
    }
    localStorage.removeItem("jp-admin-token");
    localStorage.removeItem("jp-admin-data");
    toast.success("Logged out successfully.");
    navigate({ to: "/admin/login" });
  };

  // If on login page, render clean login view without sidebar
  if (isLoginPage) {
    return <Outlet />;
  }

  if (!admin) return null;

  const SidebarContent = () => (
    <aside className="flex h-full w-64 flex-col bg-zinc-900 text-white">
      <div className="flex items-center justify-between border-b border-zinc-800 px-5 py-4">
        <div className="flex items-center gap-3">
          <div className="flex size-9 items-center justify-center rounded-lg bg-emerald-600">
            <Store className="size-5 text-white" />
          </div>
          <div>
            <p className="text-sm font-bold leading-none tracking-tight">JAIN'S PRAKRUTIK</p>
            <p className="mt-1 text-[10px] uppercase tracking-widest text-emerald-400 font-semibold">Admin Panel</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto p-3">
        {navItems.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            onClick={() => setSidebarOpen(false)}
            className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-zinc-300 transition hover:bg-zinc-800 hover:text-white"
            activeProps={{ className: "bg-emerald-700 font-semibold text-white hover:bg-emerald-700" }}
          >
            <item.icon className="size-4 shrink-0" />
            <span>{item.label}</span>
          </Link>
        ))}

        <div className="pt-4 mt-4 border-t border-zinc-800">
          <Link
            to="/"
            target="_blank"
            className="flex items-center justify-between rounded-lg px-3 py-2 text-xs text-zinc-400 hover:bg-zinc-800 hover:text-white transition"
          >
            <span className="flex items-center gap-2">
              <Store className="size-3.5" /> View Public Store
            </span>
            <ExternalLink className="size-3" />
          </Link>
        </div>
      </nav>

      <div className="border-t border-zinc-800 p-4">
        <div className="mb-3 rounded-lg bg-zinc-800/80 p-3">
          <p className="text-sm font-semibold text-white leading-tight">{admin.name}</p>
          <p className="text-xs text-zinc-400 mt-0.5 truncate">{admin.email}</p>
          <span className="mt-2 inline-block rounded-full bg-emerald-950 border border-emerald-700/60 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-300">
            {admin.role}
          </span>
        </div>
        <Button
          variant="ghost"
          size="sm"
          className="w-full justify-start gap-2 text-zinc-400 hover:text-white hover:bg-zinc-800"
          onClick={handleLogout}
        >
          <LogOut className="size-4" /> Sign Out
        </Button>
      </div>
    </aside>
  );

  return (
    <div className="flex h-screen overflow-hidden bg-zinc-50">
      {/* Desktop Sidebar */}
      <div className="hidden md:flex md:shrink-0">
        <SidebarContent />
      </div>

      {/* Mobile Sidebar Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden" onClick={() => setSidebarOpen(false)}>
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xs" />
          <div className="relative flex w-64 flex-col" onClick={(e) => e.stopPropagation()}>
            <SidebarContent />
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Mobile Header Bar */}
        <header className="flex items-center justify-between border-b bg-white px-4 py-3 md:hidden">
          <button
            onClick={() => setSidebarOpen(true)}
            className="p-1.5 rounded-md hover:bg-zinc-100"
            aria-label="Open sidebar"
          >
            <Menu className="size-6 text-zinc-700" />
          </button>
          <span className="font-semibold text-sm text-zinc-900">JAIN'S PRAKRUTIK Admin</span>
          <Link to="/" target="_blank" className="text-xs text-emerald-700 font-semibold flex items-center gap-1">
            Store <ExternalLink className="size-3" />
          </Link>
        </header>

        {/* Dynamic Route Content */}
        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
