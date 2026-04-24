import { Activity } from "lucide-react";

export const Logo = ({ className = "" }) =>
<div className={`flex items-center gap-2 ${className}`}>
    <div className="relative flex h-9 w-9 items-center justify-center rounded-xl gradient-primary shadow-glow">
      <Activity className="h-5 w-5 text-primary-foreground" strokeWidth={2.5} />
    </div>
    <div className="leading-none">
      <div className="font-display text-lg font-bold tracking-tight">MediCare</div>
      <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-primary">Pro</div>
    </div>
  </div>;