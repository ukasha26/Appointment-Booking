
import { NavLink } from "@/components/NavLink";
import { Logo } from "@/components/Logo";
import { RoleSwitcher } from "@/components/RoleSwitcher";
import { useApp } from "@/context/AppContext";
import {
  LayoutDashboard, Calendar, Users, Stethoscope, Building2,
  Settings, Bell, Search, ClipboardList, Clock, BarChart3, Home, LogOut } from
"lucide-react";
import { cn } from "@/lib/utils";
import { Link, useNavigate } from "react-router-dom";



const navByRole = {
  patient: [
  { to: "/dashboard", label: "Overview", icon: LayoutDashboard, end: true },
  { to: "/dashboard/book", label: "Book Appointment", icon: Calendar },
  { to: "/dashboard/my-appointments", label: "My Appointments", icon: ClipboardList },
  { to: "/dashboard/doctors", label: "Find Doctors", icon: Stethoscope }],

  doctor: [
  { to: "/dashboard", label: "Overview", icon: LayoutDashboard, end: true },
  { to: "/dashboard/schedule", label: "Schedule", icon: Clock },
  { to: "/dashboard/patients", label: "Upcoming Patients", icon: Users }],

  admin: [
  { to: "/dashboard", label: "Overview", icon: BarChart3, end: true },
  { to: "/dashboard/doctors-admin", label: "Doctors", icon: Stethoscope },
  { to: "/dashboard/departments", label: "Departments", icon: Building2 },
  { to: "/dashboard/appointments-admin", label: "Appointments", icon: ClipboardList },
  { to: "/dashboard/settings", label: "Settings", icon: Settings }]

};

const roleMeta = {
  patient: { name: "Alex Morgan", subtitle: "Patient · ID #PT-1042" },
  doctor: { name: "Dr. Sarah Chen", subtitle: "Cardiology · Senior Consultant" },
  admin: { name: "Jordan Reyes", subtitle: "System Administrator" }
};

export const DashboardLayout = ({ children }) => {
  const { role, currentUser, logout } = useApp();
  const navigate = useNavigate();
  const items = navByRole[role];
  const fallbackMeta = roleMeta[role];
  const me = {
    name: currentUser?.name ?? fallbackMeta.name,
    subtitle: currentUser ? `${currentUser.ui_role ?? role} account` : fallbackMeta.subtitle,
  };

  return (
    <div className="min-h-screen bg-muted/40">
      <div className="flex min-h-screen w-full">
        {/* Sidebar (desktop) */}
        <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-sidebar-border bg-sidebar lg:flex">
          <div className="flex h-16 items-center border-b border-sidebar-border px-5">
            <Link to="/"><Logo /></Link>
          </div>

          <div className="px-4 pb-3 pt-5">
            <div className="rounded-xl bg-primary-soft p-3">
              <div className="flex items-center gap-3">
                <div className={cn("flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br text-sm font-bold text-primary-foreground",
                role === "patient" ? "from-sky-400 to-blue-600" : role === "doctor" ? "from-blue-500 to-indigo-700" : "from-slate-600 to-slate-900")}>
                  {me.name.split(" ").map((n) => n[0]).slice(0, 2).join("")}
                </div>
                <div className="min-w-0">
                  <div className="truncate text-sm font-semibold">{me.name}</div>
                  <div className="truncate text-[11px] text-muted-foreground">{me.subtitle}</div>
                </div>
              </div>
            </div>
          </div>

          <nav className="flex-1 space-y-1 px-3 py-2">
            {items.map((it) => {
              const Icon = it.icon;
              return (
                <NavLink
                  key={it.to}
                  to={it.to}
                  end={it.end}
                  className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-sidebar-foreground transition-colors hover:bg-sidebar-accent"
                  activeClassName="bg-sidebar-accent text-sidebar-accent-foreground">
                  
                  <Icon className="h-4 w-4" />
                  {it.label}
                </NavLink>);

            })}
          </nav>

          <div className="border-t border-sidebar-border p-3">
            <Link to="/" className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-sidebar-accent">
              <Home className="h-4 w-4" /> Back to site
            </Link>
            <button
              onClick={async () => {
                await logout();
                navigate("/auth", { replace: true });
              }}
              className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-sidebar-accent">
              <LogOut className="h-4 w-4" /> Sign out
            </button>
          </div>
        </aside>

        {/* Main */}
        <div className="flex min-w-0 flex-1 flex-col">
          {/* Top bar */}
          <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-border bg-background/80 px-4 backdrop-blur md:px-6">
            <div className="flex items-center gap-3 lg:hidden">
              <Link to="/"><Logo /></Link>
            </div>
            <div className="hidden flex-1 md:block">
              <div className="relative max-w-md">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  className="h-10 w-full rounded-lg border border-input bg-secondary/60 pl-9 pr-3 text-sm placeholder:text-muted-foreground focus:bg-card focus:outline-none focus:ring-2 focus:ring-ring/30"
                  placeholder="Search patients, doctors, departments…" />
                
              </div>
            </div>
            <div className="ml-auto flex items-center gap-2 md:gap-3">
              <RoleSwitcher />
              <button className="relative inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground transition-colors hover:text-foreground">
                <Bell className="h-4 w-4" />
                <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-destructive" />
              </button>
            </div>
          </header>

          {/* Mobile nav scroll */}
          <div className="flex gap-1 overflow-x-auto border-b border-border bg-background px-3 py-2 lg:hidden">
            {items.map((it) => {
              const Icon = it.icon;
              return (
                <NavLink
                  key={it.to}
                  to={it.to}
                  end={it.end}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs font-medium text-muted-foreground"
                  activeClassName="border-primary bg-primary-soft text-primary">
                  
                  <Icon className="h-3.5 w-3.5" />
                  {it.label}
                </NavLink>);

            })}
          </div>

          <main className="flex-1 px-4 py-6 md:px-8 md:py-8">{children}</main>
        </div>
      </div>
    </div>);

};