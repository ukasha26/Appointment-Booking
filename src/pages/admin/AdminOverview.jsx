import { useApp } from "@/context/AppContext";
import { PageHeader, StatCard, StatusPill } from "@/components/dashboard/Shared";
import { Users, Stethoscope, Building2, CalendarCheck, TrendingUp } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, CartesianGrid, LineChart, Line, Legend } from "recharts";
import { format } from "date-fns";

const weekData = [
{ day: "Mon", appts: 38, completed: 32 },
{ day: "Tue", appts: 42, completed: 39 },
{ day: "Wed", appts: 35, completed: 30 },
{ day: "Thu", appts: 50, completed: 45 },
{ day: "Fri", appts: 48, completed: 44 },
{ day: "Sat", appts: 28, completed: 25 },
{ day: "Sun", appts: 12, completed: 10 }];


const monthData = Array.from({ length: 12 }, (_, i) => ({
  month: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][i],
  patients: Math.round(800 + Math.sin(i / 2) * 200 + i * 30)
}));

const AdminOverview = () => {
  const { appointments, doctors, departments } = useApp();
  const today = new Date().toISOString().slice(0, 10);
  const todayCount = appointments.filter((a) => a.date === today).length;

  return (
    <div>
      <PageHeader title="Hospital Overview" subtitle="System-wide performance and key metrics." />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total Patients" value="25,840" icon={Users} hint="+12% vs last month" />
        <StatCard label="Active Doctors" value={doctors.length * 22} icon={Stethoscope} tone="success" />
        <StatCard label="Departments" value={departments.length} icon={Building2} tone="warning" />
        <StatCard label="Today's Appts" value={todayCount} icon={CalendarCheck} hint={format(new Date(), "MMM d")} />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="font-display text-lg font-bold">Weekly appointments</h3>
              <p className="text-xs text-muted-foreground">Booked vs completed</p>
            </div>
            <div className="inline-flex items-center gap-1 rounded-full bg-success-soft px-2.5 py-1 text-xs font-semibold text-success">
              <TrendingUp className="h-3 w-3" /> +8.4%
            </div>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer>
              <BarChart data={weekData} barGap={6}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                <XAxis dataKey="day" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid hsl(var(--border))", background: "hsl(var(--card))", fontSize: 12 }} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Bar dataKey="appts" name="Booked" fill="hsl(var(--primary))" radius={[8, 8, 0, 0]} />
                <Bar dataKey="completed" name="Completed" fill="hsl(var(--primary-glow))" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
          <h3 className="font-display text-lg font-bold">Top departments</h3>
          <div className="mt-4 space-y-3">
            {departments.slice(0, 6).map((d, i) => {
              const pct = [92, 85, 78, 64, 52, 41][i];
              return (
                <div key={d.id}>
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium">{d.name}</span>
                    <span className="text-muted-foreground">{pct}%</span>
                  </div>
                  <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-muted">
                    <div className="h-full rounded-full gradient-primary" style={{ width: `${pct}%` }} />
                  </div>
                </div>);

            })}
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm lg:col-span-2">
          <h3 className="font-display text-lg font-bold">Patient growth</h3>
          <p className="text-xs text-muted-foreground">Total registered patients per month</p>
          <div className="mt-4 h-64 w-full">
            <ResponsiveContainer>
              <LineChart data={monthData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                <XAxis dataKey="month" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid hsl(var(--border))", background: "hsl(var(--card))", fontSize: 12 }} />
                <Line type="monotone" dataKey="patients" stroke="hsl(var(--primary))" strokeWidth={3} dot={{ fill: "hsl(var(--primary))", r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
          <h3 className="font-display text-lg font-bold">Recent activity</h3>
          <div className="mt-4 space-y-3">
            {appointments.slice(0, 5).map((a) =>
            <div key={a.id} className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-soft text-[10px] font-bold text-primary">
                  {a.patientName.split(" ").map((n) => n[0]).slice(0, 2).join("")}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-xs font-semibold">{a.patientName}</div>
                  <div className="truncate text-[11px] text-muted-foreground">{a.doctorName}</div>
                </div>
                <StatusPill status={a.status} />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>);

};

export default AdminOverview;