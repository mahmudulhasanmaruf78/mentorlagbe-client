"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { GraduationCap, Menu, X, Sun, Moon, LogOut, LayoutDashboard, User } from "lucide-react";
import { authClient, clearStoredAuth, syncJwtToken } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("mentorlagbe_theme");
    if (saved === "dark") {
      document.documentElement.classList.add("dark");
      setDark(true);
    }
  }, []);

  useEffect(() => {
    if (session?.user) {
      syncJwtToken();
    }
  }, [session?.user]);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("mentorlagbe_theme", next ? "dark" : "light");
  };

  const handleSignOut = async () => {
    await authClient.signOut();
    clearStoredAuth();
    toast.success("Signed out successfully");
    router.push("/");
    router.refresh();
  };

  const user = session?.user as
    | { name?: string; email?: string; image?: string; role?: string }
    | undefined;
  const role = (user?.role || "student").toLowerCase();
  const dashboardHref =
    role === "admin"
      ? "/dashboard/admin"
      : role === "tutor"
      ? "/dashboard/tutor"
      : "/dashboard/student";

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/tuitions", label: "Browse Tuitions" },
    { href: "/pricing", label: "Pricing / Pro Plans" },
    { href: "/#how-it-works", label: "How It Works" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/90">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5 text-xl font-bold tracking-tight text-slate-900 dark:text-white">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-600 text-white">
            <GraduationCap className="h-5 w-5" />
          </span>
          <span>
            Mentor<span className="text-indigo-600">Lagbe</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-sm font-medium transition-colors hover:text-indigo-600 ${
                pathname === item.href
                  ? "text-indigo-600"
                  : "text-slate-600 dark:text-slate-300"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            aria-label="Toggle theme"
          >
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </Button>

          {!isPending && user ? (
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 rounded-full border border-slate-200 py-1 pl-1.5 pr-3 dark:border-slate-800">
                <img
                  src={
                    user.image ||
                    `https://ui-avatars.com/api/?name=${encodeURIComponent(
                      user.name || "U"
                    )}&background=4f46e5&color=fff`
                  }
                  alt={user.name || "User"}
                  className="h-7 w-7 rounded-full object-cover"
                />
                <span className="text-sm font-medium">{user.name}</span>
                <Badge>{role}</Badge>
              </div>
              <Link href={dashboardHref}>
                <Button variant="outline" size="sm">
                  <LayoutDashboard className="h-4 w-4" />
                  Dashboard
                </Button>
              </Link>
              <Link href="/dashboard/profile">
                <Button variant="ghost" size="sm">
                  <User className="h-4 w-4" />
                  Profile
                </Button>
              </Link>
              <Button variant="ghost" size="sm" onClick={handleSignOut}>
                <LogOut className="h-4 w-4" />
                Sign Out
              </Button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link href="/sign-in">
                <Button variant="ghost" size="sm">
                  Sign In
                </Button>
              </Link>
              <Link href="/sign-up">
                <Button size="sm">Sign Up</Button>
              </Link>
            </div>
          )}
        </div>

        <button
          className="md:hidden p-2 text-slate-700 dark:text-slate-200"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 dark:border-slate-800 dark:bg-slate-950 md:hidden">
          <div className="flex flex-col gap-3">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="text-sm font-medium text-slate-700 dark:text-slate-200"
              >
                {item.label}
              </Link>
            ))}
            <hr className="border-slate-200 dark:border-slate-800" />
            {user ? (
              <>
                <Link href={dashboardHref} onClick={() => setMobileOpen(false)}>
                  <Button variant="outline" className="w-full justify-start">
                    Dashboard ({role})
                  </Button>
                </Link>
                <Link href="/dashboard/profile" onClick={() => setMobileOpen(false)}>
                  <Button variant="ghost" className="w-full justify-start">
                    Update Profile
                  </Button>
                </Link>
                <Button variant="destructive" onClick={handleSignOut}>
                  Sign Out
                </Button>
              </>
            ) : (
              <div className="flex gap-2">
                <Link href="/sign-in" className="flex-1" onClick={() => setMobileOpen(false)}>
                  <Button variant="outline" className="w-full">
                    Sign In
                  </Button>
                </Link>
                <Link href="/sign-up" className="flex-1" onClick={() => setMobileOpen(false)}>
                  <Button className="w-full">Sign Up</Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
