import { useState } from "react";
import { PageHeader } from "@/components/dashboard/Shared";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

const Field = ({ label, hint, children }) =>
<div className="grid gap-3 border-b border-border py-5 md:grid-cols-[260px_1fr] md:items-start">
    <div>
      <div className="text-sm font-semibold">{label}</div>
      {hint && <div className="mt-0.5 text-xs text-muted-foreground">{hint}</div>}
    </div>
    <div>{children}</div>
  </div>;


const Toggle = ({ defaultOn = false }) => {
  const [on, setOn] = useState(defaultOn);
  return (
    <button onClick={() => setOn(!on)} className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${on ? "bg-primary" : "bg-muted"}`}>
      <span className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform ${on ? "translate-x-5" : "translate-x-0.5"}`} />
    </button>);

};

const AdminSettings = () =>
<div>
    <PageHeader title="System Settings" subtitle="Configure your hospital's operational preferences." />

    <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
      <h3 className="font-display text-lg font-bold">Hospital information</h3>
      <Field label="Hospital name">
        <input defaultValue="MediCare Pro Central" className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm" />
      </Field>
      <Field label="Contact email" hint="Used for system notifications.">
        <input defaultValue="contact@medicarepro.com" className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm" />
      </Field>
      <Field label="Time zone">
        <select className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm">
          <option>America/New_York</option><option>Europe/London</option><option>Asia/Singapore</option>
        </select>
      </Field>

      <h3 className="mt-8 font-display text-lg font-bold">Booking preferences</h3>
      <Field label="Allow online bookings" hint="Patients can book through the portal.">
        <Toggle defaultOn />
      </Field>
      <Field label="Require approval" hint="New bookings start as pending.">
        <Toggle />
      </Field>
      <Field label="Cancellation window" hint="Hours before the appointment.">
        <input type="number" defaultValue={2} className="h-10 w-32 rounded-lg border border-input bg-background px-3 text-sm" />
      </Field>

      <h3 className="mt-8 font-display text-lg font-bold">Notifications</h3>
      <Field label="Email reminders" hint="Send reminder 24h before appointment.">
        <Toggle defaultOn />
      </Field>
      <Field label="SMS notifications">
        <Toggle defaultOn />
      </Field>

      <div className="mt-8 flex justify-end gap-2">
        <Button variant="outline">Cancel</Button>
        <Button onClick={() => toast.success("Settings saved")} className="gradient-primary text-primary-foreground">Save changes</Button>
      </div>
    </div>
  </div>;


export default AdminSettings;