import { Stethoscope, UserRound, ShieldCheck } from "lucide-react";
import { useApp } from "@/context/AppContext";

const roles = [
{ id: "patient", label: "Patient", icon: UserRound },
{ id: "doctor", label: "Doctor", icon: Stethoscope },
{ id: "admin", label: "Admin", icon: ShieldCheck }];


export const RoleSwitcher = ({ compact = false }) => {
  const { role, currentUser } = useApp();
  if (!currentUser) {
    return (
      <div className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-semibold text-muted-foreground shadow-sm">
        <UserRound className="h-3.5 w-3.5 text-primary" />
        {!compact && "Guest"}
      </div>);
  }

  const activeRole = currentUser?.ui_role ?? role;
  const selectedRole = roles.find((entry) => entry.id === activeRole) ?? roles[0];
  const Icon = selectedRole.icon;

  return (
    <div className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-semibold text-foreground shadow-sm">
      <Icon className="h-3.5 w-3.5 text-primary" />
      {!compact && selectedRole.label}
    </div>);

};