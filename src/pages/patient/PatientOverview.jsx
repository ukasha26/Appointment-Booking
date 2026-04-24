import { useApp } from "@/context/AppContext";
import { Link } from "react-router-dom";
import { PageHeader, StatCard, StatusPill } from "@/components/dashboard/Shared";
import { Calendar, ClipboardList, Stethoscope, Clock, ArrowRight, HeartPulse } from "lucide-react";
import { Button } from "@/components/ui/button";
import { format, parseISO } from "date-fns";

const PatientOverview = () => {
  const { appointments, doctors } = useApp();
  const mine = appointments.filter((a) => a.patientName === "You");
  const upcoming = mine.filter((a) => a.status !== "completed" && a.status !== "cancelled");

  return (
    <div>
      <PageHeader
        title="Welcome back, Alex"
        subtitle="Here's a quick look at your upcoming care."
        actions={
        <Button asChild className="gradient-primary text-primary-foreground shadow-clinical">
            <Link to="/dashboard/book">Book Appointment <ArrowRight className="ml-1 h-4 w-4" /></Link>
          </Button>
        } />
      

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Upcoming" value={upcoming.length} icon={Calendar} hint="Next 30 days" />
        <StatCard label="Total Visits" value={mine.length} icon={ClipboardList} tone="success" />
        <StatCard label="Specialists" value={doctors.length} icon={Stethoscope} tone="warning" hint="Available now" />
        <StatCard label="Avg Wait" value="< 10m" icon={Clock} hint="At our clinics" />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-display text-lg font-bold">Your appointments</h3>
            <Link to="/dashboard/my-appointments" className="text-xs font-semibold text-primary hover:underline">View all →</Link>
          </div>
          <div className="space-y-3">
            {upcoming.length === 0 &&
            <div className="rounded-xl border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
                No upcoming appointments. <Link to="/dashboard/book" className="font-semibold text-primary">Book one →</Link>
              </div>
            }
            {upcoming.map((a) =>
            <div key={a.id} className="flex items-center gap-4 rounded-xl border border-border bg-background p-4">
                <div className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-xl bg-primary-soft text-primary">
                  <div className="text-[10px] font-bold uppercase">{format(parseISO(a.date), "MMM")}</div>
                  <div className="text-base font-extrabold leading-none">{format(parseISO(a.date), "d")}</div>
                </div>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-semibold">{a.doctorName}</div>
                  <div className="text-xs text-muted-foreground">{a.department} · {a.time}</div>
                </div>
                <StatusPill status={a.status} />
              </div>
            )}
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
          <div className="flex items-center gap-2">
            <HeartPulse className="h-4 w-4 text-primary" />
            <h3 className="font-display text-lg font-bold">Health tip</h3>
          </div>
          <p className="mt-3 text-sm text-muted-foreground">Adults should aim for at least 150 minutes of moderate aerobic activity per week to maintain cardiovascular health.</p>
          <div className="mt-5 rounded-xl bg-gradient-soft p-4">
            <div className="text-xs font-semibold uppercase tracking-wider text-primary">Quick action</div>
            <div className="mt-1 text-sm font-semibold">Schedule annual checkup</div>
            <Button asChild size="sm" className="mt-3 gradient-primary text-primary-foreground">
              <Link to="/dashboard/book">Book now</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>);

};

export default PatientOverview;