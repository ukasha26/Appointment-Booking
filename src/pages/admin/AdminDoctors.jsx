import { useState } from "react";
import { useApp } from "@/context/AppContext";
import { PageHeader } from "@/components/dashboard/Shared";
import { Button } from "@/components/ui/button";
import { Search, Plus, MoreVertical, Star } from "lucide-react";

const AdminDoctors = () => {
  const { doctors } = useApp();
  const [q, setQ] = useState("");
  const list = doctors.filter((d) => !q || d.name.toLowerCase().includes(q.toLowerCase()) || d.department.toLowerCase().includes(q.toLowerCase()));

  return (
    <div>
      <PageHeader
        title="Doctors"
        subtitle="Manage your medical staff and their assignments."
        actions={<Button className="gradient-primary text-primary-foreground"><Plus className="mr-1 h-4 w-4" /> Add doctor</Button>} />
      

      <div className="mb-5">
        <div className="relative max-w-sm">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search doctors…" className="h-10 w-full rounded-lg border border-input bg-card pl-9 pr-3 text-sm" />
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
        <div className="hidden grid-cols-[1.5fr_1fr_1fr_0.6fr_0.6fr_auto] gap-4 border-b border-border bg-muted/40 px-5 py-3 text-[11px] font-bold uppercase tracking-wider text-muted-foreground md:grid">
          <div>Doctor</div><div>Department</div><div>Title</div><div>Rating</div><div>Status</div><div></div>
        </div>
        <div className="divide-y divide-border">
          {list.map((d) =>
          <div key={d.id} className="grid gap-3 p-4 md:grid-cols-[1.5fr_1fr_1fr_0.6fr_0.6fr_auto] md:items-center md:gap-4 md:px-5">
              <div className="flex items-center gap-3">
                <img src={d.photo} alt={d.name} loading="lazy" width={40} height={40} className="h-10 w-10 rounded-xl object-cover ring-2 ring-border" />
                <div>
                  <div className="text-sm font-semibold">{d.name}</div>
                  <div className="text-xs text-muted-foreground">{d.experience}+ years</div>
                </div>
              </div>
              <div className="text-sm">{d.department}</div>
              <div className="text-sm text-muted-foreground">{d.title}</div>
              <div className="inline-flex items-center gap-1 text-sm font-semibold text-warning">
                <Star className="h-3.5 w-3.5 fill-warning" /> {d.rating}
              </div>
              <div><span className="rounded-full bg-success-soft px-2.5 py-1 text-[11px] font-semibold text-success">Active</span></div>
              <button className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground"><MoreVertical className="h-4 w-4" /></button>
            </div>
          )}
        </div>
      </div>
    </div>);

};

export default AdminDoctors;