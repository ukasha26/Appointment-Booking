import { useState } from "react";
import { useApp } from "@/context/AppContext";
import { PageHeader, StatusPill } from "@/components/dashboard/Shared";
import { Button } from "@/components/ui/button";
import { format, parseISO } from "date-fns";
import { Calendar, X, Search } from "lucide-react";
import { Link } from "react-router-dom";
import { toast } from "sonner";

const tabs = ["Upcoming", "Past", "Cancelled"];

const MyAppointments = () => {
  const { appointments, updateStatus } = useApp();
  const [tab, setTab] = useState("Upcoming");
  const [q, setQ] = useState("");

  const mine = appointments.filter((a) => a.patientName === "You");
  const filtered = mine.filter((a) => {
    if (tab === "Upcoming") return ["pending", "approved"].includes(a.status);
    if (tab === "Past") return a.status === "completed";
    return a.status === "cancelled";
  }).filter((a) => !q || a.doctorName.toLowerCase().includes(q.toLowerCase()) || a.department.toLowerCase().includes(q.toLowerCase()));

  const cancel = async (id) => {
    try {
      await updateStatus(id, "cancelled");
      toast.success("Appointment cancelled");
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div>
      <PageHeader
        title="My Appointments"
        subtitle="Track, reschedule, or cancel your bookings."
        actions={
        <Button asChild className="gradient-primary text-primary-foreground"><Link to="/dashboard/book">+ New booking</Link></Button>
        } />
      

      <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="inline-flex rounded-xl border border-border bg-card p-1 shadow-sm">
          {tabs.map((t) =>
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`rounded-lg px-4 py-1.5 text-sm font-semibold transition-all ${tab === t ? "gradient-primary text-primary-foreground shadow-clinical" : "text-muted-foreground hover:text-foreground"}`}>
            {t}</button>
          )}
        </div>
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by doctor or department" className="h-10 w-full rounded-lg border border-input bg-card pl-9 pr-3 text-sm md:w-72" />
        </div>
      </div>

      <div className="space-y-3">
        {filtered.length === 0 &&
        <div className="rounded-2xl border border-dashed border-border bg-card p-12 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary-soft">
              <Calendar className="h-6 w-6 text-primary" />
            </div>
            <h3 className="mt-4 font-display text-lg font-bold">No appointments here</h3>
            <p className="mt-1 text-sm text-muted-foreground">When you book, they'll show up here.</p>
            <Button asChild className="mt-5 gradient-primary text-primary-foreground"><Link to="/dashboard/book">Book now</Link></Button>
          </div>
        }
        {filtered.map((a) =>
        <div key={a.id} className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-5 shadow-sm md:flex-row md:items-center">
            <div className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-xl bg-primary-soft text-primary">
              <div className="text-[10px] font-bold uppercase">{format(parseISO(a.date), "MMM")}</div>
              <div className="text-lg font-extrabold leading-none">{format(parseISO(a.date), "d")}</div>
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <div className="font-semibold">{a.doctorName}</div>
                <StatusPill status={a.status} />
              </div>
              <div className="mt-0.5 text-sm text-muted-foreground">{a.department} · {a.time} · {a.reason ?? "Consultation"}</div>
            </div>
            {tab === "Upcoming" &&
          <div className="flex gap-2">
                <Button variant="outline" size="sm">Reschedule</Button>
                <Button variant="outline" size="sm" onClick={() => cancel(a.id)} className="text-destructive hover:bg-destructive-soft hover:text-destructive">
                  <X className="mr-1 h-3.5 w-3.5" /> Cancel
                </Button>
              </div>
          }
          </div>
        )}
      </div>
    </div>);

};

export default MyAppointments;