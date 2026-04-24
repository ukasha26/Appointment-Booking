import { useState } from "react";
import { useApp } from "@/context/AppContext";
import { PageHeader, StatusPill } from "@/components/dashboard/Shared";
import { Button } from "@/components/ui/button";
import { Search, Play, CheckCircle2, UserX } from "lucide-react";
import { format, parseISO } from "date-fns";
import { toast } from "sonner";

const DoctorPatients = () => {
  const { appointments, updateStatus } = useApp();
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState("all");

  const list = appointments.
  filter((a) => filter === "all" || a.status === filter).
  filter((a) => !q || a.patientName.toLowerCase().includes(q.toLowerCase())).
  sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));

  const setStatus = async (id, status) => {
    try {
      await updateStatus(id, status);
      toast.success(`Marked as ${status}`);
    } catch (error) {
      toast.error(error.message);
    }
  };

  const filters = [
  { value: "all", label: "All" },
  { value: "pending", label: "Pending" },
  { value: "approved", label: "Approved" },
  { value: "completed", label: "Completed" },
  { value: "cancelled", label: "Cancelled" }];


  return (
    <div>
      <PageHeader title="Upcoming Patients" subtitle="Manage today's queue and update appointment statuses." />

      <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2">
          {filters.map((f) =>
          <button key={f.value} onClick={() => setFilter(f.value)}
          className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition-all ${filter === f.value ? "border-primary bg-primary-soft text-primary" : "border-border bg-card text-muted-foreground hover:text-foreground"}`}>
              {f.label}
            </button>
          )}
        </div>
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search patient" className="h-10 w-full rounded-lg border border-input bg-card pl-9 pr-3 text-sm md:w-64" />
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
        <div className="hidden grid-cols-[1.5fr_1fr_1fr_1fr_auto] gap-4 border-b border-border bg-muted/40 px-5 py-3 text-[11px] font-bold uppercase tracking-wider text-muted-foreground md:grid">
          <div>Patient</div><div>Date & Time</div><div>Reason</div><div>Status</div><div className="text-right">Actions</div>
        </div>
        <div className="divide-y divide-border">
          {list.map((a) =>
          <div key={a.id} className="grid gap-3 p-4 md:grid-cols-[1.5fr_1fr_1fr_1fr_auto] md:items-center md:gap-4 md:px-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-soft text-xs font-bold text-primary">
                  {a.patientName.split(" ").map((n) => n[0]).slice(0, 2).join("")}
                </div>
                <div>
                  <div className="text-sm font-semibold">{a.patientName}</div>
                  <div className="text-xs text-muted-foreground md:hidden">{format(parseISO(a.date), "MMM d")} · {a.time}</div>
                </div>
              </div>
              <div className="hidden text-sm md:block">{format(parseISO(a.date), "MMM d")} · <span className="text-muted-foreground">{a.time}</span></div>
              <div className="hidden text-sm text-muted-foreground md:block">{a.reason ?? "Consultation"}</div>
              <div><StatusPill status={a.status} /></div>
              <div className="flex flex-wrap justify-end gap-1">
                {a.status === "pending" &&
              <Button size="sm" variant="outline" onClick={() => setStatus(a.id, "approved")}><Play className="mr-1 h-3 w-3" /> Approve</Button>
              }
                {a.status === "approved" &&
              <Button size="sm" onClick={() => setStatus(a.id, "completed")} className="gradient-primary text-primary-foreground"><CheckCircle2 className="mr-1 h-3 w-3" /> Complete</Button>
              }
                {(a.status === "approved" || a.status === "pending") &&
              <Button size="sm" variant="outline" onClick={() => setStatus(a.id, "cancelled")} className="text-destructive hover:bg-destructive-soft hover:text-destructive">
                    <UserX className="mr-1 h-3 w-3" /> Cancel
                  </Button>
              }
              </div>
            </div>
          )}
          {list.length === 0 && <div className="p-12 text-center text-sm text-muted-foreground">No patients match your filters.</div>}
        </div>
      </div>
    </div>);

};

export default DoctorPatients;