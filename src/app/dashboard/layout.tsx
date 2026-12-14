"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  Bookmark,
  BookOpen,
  CreditCard,
  FileText,
  LayoutDashboard,
  Menu,
  PlusCircle,
  User,
  Users,
  X,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { Badge } from "@/components/ui/badge";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (!isPending && !session?.user) {
      router.replace("/sign-in");
    }
  }, [isPending, session, router]);

  if (isPending) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-indigo-600 border-t-transparent" />
      </div>
    );
  }

  if (!session?.user) return null;

  const user = session.user as {
    name?: string;
    email?: string;
    role?: string;
    plan?: string;
  };
  const role = (user.role || "student").toLowerCase();

  const studentLinks = [
    { href: "/dashboard/student", label: "Overview", icon: LayoutDashboard },
    {
      href: "/dashboard/student/my-applications",
      label: "My Applications",
      icon: FileText,
    },
    {
      href: "/dashboard/student/saved-tuitions",
      label: "Saved Tuitions",
      icon: Bookmark,
    },
  ];

  const tutorLinks = [
    { href: "/dashboard/tutor", label: "Overview", icon: LayoutDashboard },
    {
      href: "/dashboard/tutor/post-tuition",
      label: "Post a Tuition",
      icon: PlusCircle,
    },
    {
      href: "/dashboard/tutor/my-tuitions",
      label: "My Created Tuitions",
      icon: BookOpen,
    },
    { href: "/dashboard/tutor/applicants", label: "Manage Applicants", icon: Users },
  ];

  const adminLinks = [
    { href: "/dashboard/admin", label: "Overview", icon: LayoutDashboard },
    { href: "/dashboard/admin/users", label: "User Management", icon: Users },
    {
      href: "/dashboard/admin/tuitions",
      label: "Tuition Approvals",
      icon: BookOpen,
    },
    {
      href: "/dashboard/admin/transactions",
      label: "Transactions",
      icon: CreditCard,
    },
  ];

  const roleLinks =
    role === "admin"
      ? adminLinks
      : role === "tutor"
      ? tutorLinks
      : studentLinks;

  const links = [
    ...roleLinks,
    { href: "/dashboard/profile", label: "Update Profile", icon: User },
  ];

  return (
    <div className="flex min-h-[calc(100vh-4rem)] w-full">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-16 left-0 z-40 w-64 transform border-r border-slate-200 bg-slate-50 p-4 transition-transform dark:border-slate-800 dark:bg-slate-900 md:static md:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="mb-6 rounded-xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-950">
          <p className="truncate font-semibold">{user.name}</p>
          <p className="truncate text-xs text-slate-500">{user.email}</p>
          <div className="mt-2 flex gap-2">
            <Badge>{role}</Badge>
            <Badge variant={user.plan === "pro" ? "success" : "outline"}>
              {user.plan || "free"}
            </Badge>
          </div>
        </div>

        <nav className="space-y-1">
          {links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setSidebarOpen(false)}
              className={`flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                pathname === item.href
                  ? "bg-indigo-600 text-white"
                  : "text-slate-700 hover:bg-slate-200/70 dark:text-slate-300 dark:hover:bg-slate-800"
              }`}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 p-4 sm:p-6 lg:p-8">
        <div className="mb-4 flex items-center justify-between md:hidden">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium dark:border-slate-700"
          >
            {sidebarOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            Menu
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
