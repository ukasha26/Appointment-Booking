import { useState } from "react";
import { useApp } from "@/context/AppContext";
import { PageHeader } from "@/components/dashboard/Shared";
import { Button } from "@/components/ui/button";
import { Search, Star } from "lucide-react";
import { Link } from "react-router-dom";

const FindDoctors = () => {
  const { doctors, departments } = useApp();
  const [q, setQ] = useState("");
  const [dep, setDep] = useState("All");

  const filtered = doctors.filter((d) =>
  (dep === "All" || d.department === dep) && (
  !q || d.name.toLowerCase().includes(q.toLowerCase()) || d.department.toLowerCase().includes(q.toLowerCase()))
  );

  return (
    <div>
      <PageHeader title="Find Doctors" subtitle="Browse our specialists and book directly." />

      <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by name or specialty" className="h-11 w-full rounded-xl border border-input bg-card pl-9 pr-3 text-sm" />
        </div>
        <div className="flex flex-wrap gap-2">
          {["All", ...departments.map((d) => d.name)].map((d) =>
          <button key={d} onClick={() => setDep(d)}
          className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition-all ${dep === d ? "border-primary bg-primary-soft text-primary" : "border-border bg-card text-muted-foreground hover:text-foreground"}`}>
              {d}
            </button>
          )}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((d) =>
        <div key={d.id} className="rounded-2xl border border-border bg-card p-5 shadow-sm transition-all hover:shadow-clinical-lg">
            <div className="flex items-center gap-4">
              <img src={d.photo} alt={d.name} loading="lazy" width={56} height={56} className="h-14 w-14 rounded-2xl object-cover ring-2 ring-border" />
              <div className="min-w-0 flex-1">
                <div className="font-semibold">{d.name}</div>
                <div className="text-xs text-muted-foreground">{d.title}</div>
              </div>
              <div className="inline-flex items-center gap-1 text-xs font-semibold text-warning">
                <Star className="h-3.5 w-3.5 fill-warning" /> {d.rating}
              </div>
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
              <span className="rounded-full bg-primary-soft px-2.5 py-1 text-xs font-semibold text-primary">{d.department}</span>
              <Button asChild size="sm" className="gradient-primary text-primary-foreground"><Link to="/dashboard/book">Book</Link></Button>
            </div>
          </div>
        )}
      </div>
    </div>);

};

export default FindDoctors;