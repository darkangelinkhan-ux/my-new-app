import { Link, useLocation } from "wouter";
import { Wrench, Home, User, LayoutDashboard } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { cn } from "@/lib/utils";

export function Layout({ children }: { children: React.ReactNode }) {
  const [path] = useLocation();
  const { user } = useAuth();

  const navItems =
    user?.role === "mechanic"
      ? [
          { href: "/mechanic-dashboard", label: "Jobs", icon: LayoutDashboard },
          { href: "/clients", label: "Clients", icon: User },
          { href: "/earnings", label: "Earnings", icon: Home },
        ]
      : user
        ? [
            { href: "/client-dashboard", label: "Home", icon: Home },
            { href: "/request-service", label: "Book", icon: Wrench },
            { href: "/profile", label: "Profile", icon: User },
          ]
        : [];

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <header className="sticky top-0 z-40 border-b border-border/40 bg-background/90 backdrop-blur px-4 h-14 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-bold">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <Wrench className="h-4 w-4 text-primary-foreground" />
          </div>
          <span className="hidden sm:inline">
            Mech<span className="text-primary">Connect</span>
          </span>
        </Link>
        {!user && (
          <div className="flex gap-2 text-sm">
            <Link href="/login" className="text-muted-foreground hover:text-primary">
              Log in
            </Link>
            <Link href="/register" className="text-primary font-medium">
              Sign up
            </Link>
          </div>
        )}
      </header>

      <main className="flex-1 pb-20">{children}</main>

      {user && navItems.length > 0 && (
        <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-border/40 bg-background/95 backdrop-blur">
          <div className="max-w-lg mx-auto flex justify-around py-2">
            {navItems.map(({ href, label, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                className={cn(
                  "flex flex-col items-center gap-0.5 px-3 py-1 text-xs transition-colors",
                  path === href || path.startsWith(href + "/")
                    ? "text-primary"
                    : "text-muted-foreground",
                )}
              >
                <Icon className="h-5 w-5" />
                {label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </div>
  );
}
