import { useApp } from "@/context/AppContext";
import { PageHeader, StatCard, StatusPill } from "@/components/dashboard/Shared";
import { Calendar, Users, CheckCircle2, Clock, ArrowRight } from "lucide-react";
import { format } from "date-fns";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const DoctorOverview = () => {
  const { appointments } = useApp();
  const today = new Date().toISOString().slice(0, 10);
  const todays = appointments.filter((a) => a.doctorName === "Dr. Sarah Chen" && a.date === today);
  const completed = appointments.filter((a) => a.doctorName === "Dr. Sarah Chen" && a.status === "completed").length;
  const upcoming = appointments.filter((a) => a.doctorName === "Dr. Sarah Chen" && a.date >= today && a.status !== "cancelled");

  return (
    <div>
      <PageHeader title="Good morning, Dr. Chen" subtitle="Here's your schedule for today." />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Today's Patients" value={todays.length} icon={Calendar} hint={format(new Date(), "MMM d, yyyy")} />
        <StatCard label="Upcoming" value={upcoming.length} icon={Users} tone="warning" />
        <StatCard label="Completed" value={completed} icon={CheckCircle2} tone="success" />
        <StatCard label="Avg Visit" value="22m" icon={Clock} hint="This week" />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-display text-lg font-bold">Today's queue</h3>
            <Link to="/dashboard/patients" className="text-xs font-semibold text-primary hover:underline">Manage all →</Link>
          </div>
          <div className="space-y-3">
            {todays.length === 0 && <div className="rounded-xl border border-dashed border-border p-8 text-center text-sm text-muted-foreground">No appointments scheduled today.</div>}
            {todays.map((a) =>
            <div key={a.id} className="flex items-center gap-4 rounded-xl border border-border bg-background p-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-soft text-sm font-bold text-primary">
                  {a.patientName.split(" ").map((n) => n[0]).slice(0, 2).join("")}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-semibold">{a.patientName}</div>
                  <div className="text-xs text-muted-foreground">{a.time} · {a.reason ?? "Consultation"}</div>
                </div>
                <StatusPill status={a.status} />
              </div>
            )}
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
          <h3 className="font-display text-lg font-bold">Quick actions</h3>
          <div className="mt-4 space-y-2">
            <Button asChild variant="outline" className="w-full justify-between"><Link to="/dashboard/schedule">Set availability <ArrowRight className="h-4 w-4" /></Link></Button>
            <Button asChild variant="outline" className="w-full justify-between"><Link to="/dashboard/patients">Patient list <ArrowRight className="h-4 w-4" /></Link></Button>
            <Button variant="outline" className="w-full justify-between">Block time off <ArrowRight className="h-4 w-4" /></Button>
          </div>
        </div>
      </div>
    </div>);

};

export default DoctorOverview;