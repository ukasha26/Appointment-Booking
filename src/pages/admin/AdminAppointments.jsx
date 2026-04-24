import { useState } from "react";
import { useApp } from "@/context/AppContext";
import { PageHeader, StatusPill } from "@/components/dashboard/Shared";
import { Search, Filter } from "lucide-react";
import { format, parseISO } from "date-fns";

const AdminAppointments = () => {
  const { appointments } = useApp();
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("all");

  const list = appointments.
  filter((a) => status === "all" || a.status === status).
  filter((a) => !q || a.patientName.toLowerCase().includes(q.toLowerCase()) || a.doctorName.toLowerCase().includes(q.toLowerCase())).
  sort((a, b) => (b.date + b.time).localeCompare(a.date + a.time));

  return (
    <div>
      <PageHeader title="All Appointments" subtitle="System-wide appointment registry." />

      <div className="mb-5 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="relative flex-1 md:max-w-sm">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search patient or doctor…" className="h-10 w-full rounded-lg border border-input bg-card pl-9 pr-3 text-sm" />
        </div>
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-muted-foreground" />
          <select value={status} onChange={(e) => setStatus(e.target.value)} className="h-10 rounded-lg border border-input bg-card px-3 text-sm">
            <option value="all">All statuses</option>
            <option value="pending">Pending</option>
            <option value="approved">Approved</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
        <div className="hidden grid-cols-[1.2fr_1.2fr_1fr_0.8fr_0.8fr] gap-4 border-b border-border bg-muted/40 px-5 py-3 text-[11px] font-bold uppercase tracking-wider text-muted-foreground md:grid">
          <div>Patient</div><div>Doctor</div><div>Department</div><div>Date · Time</div><div>Status</div>
        </div>
        <div className="divide-y divide-border">
          {list.map((a) =>
          <div key={a.id} className="grid gap-2 p-4 md:grid-cols-[1.2fr_1.2fr_1fr_0.8fr_0.8fr] md:items-center md:gap-4 md:px-5">
              <div className="text-sm font-semibold">{a.patientName}</div>
              <div className="text-sm">{a.doctorName}</div>
              <div className="text-sm text-muted-foreground">{a.department}</div>
              <div className="text-sm">{format(parseISO(a.date), "MMM d")} <span className="text-muted-foreground">· {a.time}</span></div>
              <div><StatusPill status={a.status} /></div>
            </div>
          )}
        </div>
      </div>
    </div>);

};

export default AdminAppointments;