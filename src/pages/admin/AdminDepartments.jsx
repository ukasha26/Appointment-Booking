import { useApp } from "@/context/AppContext";
import { PageHeader } from "@/components/dashboard/Shared";
import { Button } from "@/components/ui/button";
import { Plus, MoreVertical, Building2 } from "lucide-react";

const AdminDepartments = () => {
  const { departments } = useApp();

  return (
    <div>
      <PageHeader
        title="Departments"
        subtitle="Organize your hospital's medical specialties."
        actions={<Button className="gradient-primary text-primary-foreground"><Plus className="mr-1 h-4 w-4" /> Add department</Button>} />
      

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {departments.map((d) =>
        <div key={d.id} className="rounded-2xl border border-border bg-card p-5 shadow-sm transition-all hover:shadow-clinical-lg">
            <div className="flex items-start justify-between">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl gradient-primary shadow-glow">
                <Building2 className="h-5 w-5 text-primary-foreground" />
              </div>
              <button className="text-muted-foreground hover:text-foreground"><MoreVertical className="h-4 w-4" /></button>
            </div>
            <div className="mt-4">
              <div className="font-display text-lg font-bold">{d.name}</div>
              <div className="mt-1 text-sm text-muted-foreground">{d.description}</div>
            </div>
            <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
              <div className="text-sm"><span className="font-bold">{d.doctors}</span> <span className="text-muted-foreground">doctors</span></div>
              <Button size="sm" variant="outline">Manage</Button>
            </div>
          </div>
        )}
      </div>
    </div>);

};

export default AdminDepartments;