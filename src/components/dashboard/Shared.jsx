

export const PageHeader = ({
  title,
  subtitle,
  actions




}) =>
<div className="mb-7 flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
    <div>
      <h1 className="font-display text-2xl font-bold tracking-tight md:text-3xl">{title}</h1>
      {subtitle && <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>}
    </div>
    {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
  </div>;


export const StatCard = ({
  label,
  value,
  hint,
  icon: Icon,
  tone = "primary"






}) => {
  const tones = {
    primary: "bg-primary-soft text-primary",
    success: "bg-success-soft text-success",
    warning: "bg-warning-soft text-warning",
    destructive: "bg-destructive-soft text-destructive"
  };
  return (
    <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{label}</div>
          <div className="mt-2 font-display text-3xl font-bold">{value}</div>
          {hint && <div className="mt-1 text-xs text-muted-foreground">{hint}</div>}
        </div>
        <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${tones[tone]}`}>
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </div>);

};

export const StatusPill = ({ status }) => {
  const map = {
    pending: "bg-warning-soft text-warning",
    approved: "bg-primary-soft text-primary",
    available: "bg-success-soft text-success",
    blocked: "bg-destructive-soft text-destructive",
    confirmed: "bg-primary-soft text-primary",
    "in-progress": "bg-accent text-accent-foreground",
    completed: "bg-success-soft text-success",
    "no-show": "bg-destructive-soft text-destructive",
    cancelled: "bg-muted text-muted-foreground"
  };
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold capitalize ${map[status] ?? "bg-muted text-muted-foreground"}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {status.replace("-", " ")}
    </span>);

};