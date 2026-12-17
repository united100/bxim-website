import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { Eye, EyeOff, Lock, Shield, ArrowLeft } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { BximWordmark } from "@/components/BximWordmark";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/admin-login")({
  head: () => ({
    meta: [
      { title: "Admin Login — BXIM Consultancy" },
      { name: "description", content: "Secure sign-in for the BXIM Consultancy content administration area." },
      { property: "og:title", content: "Admin Login — BXIM Consultancy" },
      { property: "og:description", content: "Secure access to BXIM Consultancy content administration." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AdminLogin,
});

function AdminLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      supabase.auth
        .getUser()
        .then(({ data }) => {
          if (data.user) navigate({ to: "/admin/posts" });
        })
        .catch(() => {});
    } catch {
      setError("Admin sign-in isn't configured on this server yet.");
    }
  }, [navigate]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });
      if (signInError) throw signInError;

      const { data: userData, error: userError } = await supabase.auth.getUser();
      if (userError || !userData.user) throw new Error("We could not verify your account.");
      const { data: isAdmin, error: roleError } = await supabase.rpc("has_role", {
        _user_id: userData.user.id,
        _role: "admin",
      });
      if (roleError || !isAdmin) {
        await supabase.auth.signOut();
        throw new Error("This account does not have administrator access.");
      }
      navigate({ to: "/admin/posts" });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Sign in failed.");
      setLoading(false);
    }
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center bg-gradient-hero px-4">
      <div aria-hidden className="absolute inset-0 grid-bg opacity-50" />

      <div className="relative w-full max-w-md">
        <Button asChild variant="ghost" className="mb-5 -ml-3 text-muted-foreground">
          <a href="/"><ArrowLeft /> Back to website</a>
        </Button>
        <div className="flex justify-center mb-8">
          <BximWordmark height={84} className="w-[150px]" />
        </div>

        <div className="theme-light rounded-xl border border-border bg-white p-8 shadow-card">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-9 h-9 rounded-lg bg-brand/10 flex items-center justify-center">
              <Shield className="w-4 h-4 text-brand-deep" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-navy">
                Sign in
              </h1>
              <p className="text-xs text-muted-foreground">
                 Use your BXIM account to continue
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-xs font-medium text-muted-foreground mb-1.5">
                Email address
              </label>
              <input
                type="email"
                 id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
                className="w-full px-3 py-2.5 bg-white border border-border rounded-md text-sm text-navy placeholder:text-muted-foreground/60 focus:outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 transition-colors"
                placeholder="admin@bxim.in"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-xs font-medium text-muted-foreground mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                 id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  autoComplete="current-password"
                  className="w-full px-3 py-2.5 pr-10 bg-white border border-border rounded-md text-sm text-navy placeholder:text-muted-foreground/60 focus:outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 transition-colors"
                  placeholder="••••••••"
                />
                <Button
                  variant="ghost"
                  size="icon"
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-1 top-1/2 -translate-y-1/2 text-muted-foreground"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </Button>
              </div>
            </div>

            {error && (
              <div className="px-3 py-2.5 bg-destructive/10 border border-destructive/20 rounded-lg text-xs text-destructive">
                {error}
              </div>
            )}

            <Button
              type="submit"
              disabled={loading}
              className="h-11 w-full bg-[#2F7FC1] text-white hover:bg-[#276CA6]"
            >
              {loading ? (
                <>
                  <span className="w-4 h-4 border-2 border-accent-foreground/30 border-t-accent-foreground rounded-full animate-spin" />
                  Signing in…
                </>
              ) : (
                <>
                  <Lock className="w-4 h-4" />
                  Sign In
                </>
              )}
            </Button>
          </form>
        </div>

        <p className="text-center text-xs text-muted-foreground mt-6">
          Secure access · Authorised users only
        </p>
      </div>
    </div>
  );
}
