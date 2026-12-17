import {
  createFileRoute,
  Outlet,
  Link,
  redirect,
  useNavigate,
  useRouterState,
} from "@tanstack/react-router";
import { useEffect, useState } from "react";
import type { User } from "@supabase/supabase-js";
import {
  FileText,
  PlusCircle,
  LogOut,
  ChevronRight,
  Users,
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { BximWordmark } from "@/components/BximWordmark";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/admin")({
  ssr: false,
  beforeLoad: async () => {
    const { data, error } = await supabase.auth.getUser();
    if (error || !data.user) throw redirect({ to: "/admin-login" });
    const { data: isAdmin } = await supabase.rpc("has_role", {
      _user_id: data.user.id,
      _role: "admin",
    });
    if (!isAdmin) throw redirect({ to: "/admin-login" });
    return { user: data.user };
  },
  head: () => ({
    meta: [
      { title: "Administration — BXIM Consultancy" },
      { name: "description", content: "BXIM Consultancy content administration workspace." },
      { property: "og:title", content: "Administration — BXIM Consultancy" },
      { property: "og:description", content: "BXIM Consultancy content administration workspace." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AdminLayout,
});

function AdminLayout() {
  const navigate = useNavigate();
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;

  const routeContext = Route.useRouteContext();
  const [session, setSession] = useState<User | null>(routeContext.user);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getUser().then(async ({ data }) => {
      const user = data.user ?? null;
      if (!user) {
        setSession(null);
        setLoading(false);
        navigate({ to: "/admin-login" });
        return;
      }
      const { data: isAdmin } = await supabase.rpc("has_role", { _user_id: user.id, _role: "admin" });
      setSession(isAdmin ? user : null);
      setLoading(false);
      if (!isAdmin) navigate({ to: "/admin-login" });
    });
  }, [navigate]);

  async function handleLogout() {
    await supabase.auth.signOut();
    navigate({ to: "/admin-login", replace: true });
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-accent/20 border-t-accent rounded-full animate-spin" />
      </div>
    );
  }

  if (!session) return null;

  const navItems = [
    { to: "/admin/posts", label: "All Posts", icon: FileText },
    { to: "/admin/posts/new", label: "New Post", icon: PlusCircle },
    { to: "/admin/contacts", label: "Contact Leads", icon: Users },
  ];

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <aside className="w-60 shrink-0 border-r border-border/50 flex flex-col bg-card/20">
        <div className="p-5 border-b border-border/50">
          <Link to="/" className="block mb-1">
            <BximWordmark height={28} />
          </Link>
          <span className="text-[10px] font-mono text-muted-foreground/60 uppercase tracking-widest">
            Admin Panel
          </span>
        </div>

        <nav className="flex-1 p-3 space-y-0.5">
          <p className="px-3 pt-3 pb-1.5 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground/50">
            Content
          </p>
          {navItems.map(({ to, label, icon: Icon }) => {
            const active = currentPath === to || currentPath.startsWith(to + "/");
            return (
              <Link
                key={to}
                to={to}
                className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-colors ${
                  active
                    ? "bg-accent/10 text-accent border border-accent/20"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary/40"
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                {label}
                {active && (
                  <ChevronRight className="w-3 h-3 ml-auto text-accent/60" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="p-3 border-t border-border/50">
          <div className="px-3 py-2 mb-1">
            <p className="text-xs font-medium text-foreground truncate">
               {session.email ?? "Administrator"}
            </p>
            <p className="text-[10px] text-muted-foreground">Administrator</p>
          </div>
          <Button
            variant="ghost"
            onClick={handleLogout}
            className="w-full justify-start text-muted-foreground"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </Button>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 min-w-0 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
}
