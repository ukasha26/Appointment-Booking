import { useEffect, useState } from "react";
import { Navigate, useNavigate, useSearchParams } from "react-router-dom";
import { ShieldCheck, Stethoscope, UserRound, LogIn, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useApp } from "@/context/AppContext";

const authHighlights = [
  { icon: ShieldCheck, title: "Role secured", desc: "Admin and doctor panels are protected by backend role checks." },
  { icon: Stethoscope, title: "Doctor workspace", desc: "Doctors see their own appointments and availability only." },
  { icon: UserRound, title: "Patient signup", desc: "New users can register as patients and book appointments." },
];

const Auth = () => {
  const { token, currentUser, isSyncing, login, register } = useApp();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [mode, setMode] = useState("login");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    password_confirmation: "",
  });

  useEffect(() => {
    if (token && currentUser && !isSyncing) {
      navigate("/dashboard", { replace: true });
    }
  }, [currentUser, isSyncing, navigate, token]);

  useEffect(() => {
    const requestedMode = searchParams.get("mode");

    if (requestedMode === "signup" || requestedMode === "login") {
      setMode(requestedMode);
    }
  }, [searchParams]);

  if (token && !currentUser && isSyncing) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="rounded-2xl border border-border bg-card px-6 py-4 text-sm text-muted-foreground shadow-sm">
          Loading your account...
        </div>
      </div>
    );
  }

  if (token && currentUser && !isSyncing) {
    return <Navigate to="/dashboard" replace />;
  }

  const updateField = (field) => (event) => {
    setForm((current) => ({
      ...current,
      [field]: event.target.value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      if (mode === "login") {
        await login({
          email: form.email,
          password: form.password,
        });
      } else {
        if (form.password !== form.password_confirmation) {
          throw new Error("Passwords do not match.");
        }

        await register({
          name: form.name,
          email: form.email,
          password: form.password,
          password_confirmation: form.password_confirmation,
        });
      }

      navigate("/dashboard", { replace: true });
    } catch (submitError) {
      setError(submitError.message || "Authentication failed.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="grid min-h-screen lg:grid-cols-[1.1fr_0.9fr]">
        <section className="relative overflow-hidden bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.22),_transparent_35%),linear-gradient(135deg,_rgba(2,6,23,0.98),_rgba(15,23,42,0.94))] px-6 py-10 text-white sm:px-10 lg:px-14">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:32px_32px] opacity-25" />
          <div className="relative z-10 flex h-full flex-col justify-between gap-10">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/8 px-3 py-1 text-xs font-semibold text-white/80">
                <ShieldCheck className="h-3.5 w-3.5" /> Secure access for all roles
              </div>
              <h1 className="mt-6 max-w-xl font-display text-4xl font-bold tracking-tight sm:text-5xl">
                Sign in, sign up, and keep admin access locked down.
              </h1>
              <p className="mt-4 max-w-xl text-sm leading-6 text-white/72 sm:text-base">
                Patients can create their own account. Doctors and admins only enter through protected accounts seeded or created by the hospital.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
              {authHighlights.map((item) => {
                const Icon = item.icon;

                return (
                  <div key={item.title} className="rounded-2xl border border-white/10 bg-white/8 p-4 backdrop-blur-sm">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/12">
                      <Icon className="h-5 w-5 text-sky-200" />
                    </div>
                    <div className="mt-3 text-sm font-semibold text-white">{item.title}</div>
                    <p className="mt-1 text-xs leading-5 text-white/66">{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="flex items-center justify-center px-6 py-10 sm:px-10 lg:px-12">
          <div className="w-full max-w-lg rounded-3xl border border-border bg-card p-6 shadow-clinical-lg sm:p-8">
            <div className="flex items-center justify-between gap-4">
              <div>
                <div className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">MediCare Pro</div>
                <h2 className="mt-2 font-display text-2xl font-bold text-foreground">
                  {mode === "login" ? "Welcome back" : "Create your patient account"}
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  {mode === "login"
                    ? "Use your existing account to reach the correct panel."
                    : "Sign up as a patient. Admin and doctor accounts stay restricted."}
                </p>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 rounded-2xl bg-muted p-1">
              <button
                type="button"
                onClick={() => setMode("login")}
                className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-all ${
                  mode === "login" ? "bg-card text-foreground shadow-sm" : "text-muted-foreground"
                }`}
              >
                <LogIn className="h-4 w-4" /> Sign in
              </button>
              <button
                type="button"
                onClick={() => setMode("signup")}
                className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-all ${
                  mode === "signup" ? "bg-card text-foreground shadow-sm" : "text-muted-foreground"
                }`}
              >
                <UserPlus className="h-4 w-4" /> Sign up
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              {mode === "signup" && (
                <div>
                  <label className="mb-2 block text-sm font-medium text-foreground">Full name</label>
                  <input
                    value={form.name}
                    onChange={updateField("name")}
                    className="h-11 w-full rounded-xl border border-input bg-background px-4 text-sm outline-none transition-all focus:border-primary/40 focus:ring-2 focus:ring-primary/20"
                    placeholder="Alex Morgan"
                    required
                  />
                </div>
              )}

              <div>
                <label className="mb-2 block text-sm font-medium text-foreground">Email</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={updateField("email")}
                  className="h-11 w-full rounded-xl border border-input bg-background px-4 text-sm outline-none transition-all focus:border-primary/40 focus:ring-2 focus:ring-primary/20"
                  placeholder="you@example.com"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-foreground">Password</label>
                <input
                  type="password"
                  value={form.password}
                  onChange={updateField("password")}
                  className="h-11 w-full rounded-xl border border-input bg-background px-4 text-sm outline-none transition-all focus:border-primary/40 focus:ring-2 focus:ring-primary/20"
                  placeholder="••••••••"
                  required
                />
              </div>

              {mode === "signup" && (
                <div>
                  <label className="mb-2 block text-sm font-medium text-foreground">Confirm password</label>
                  <input
                    type="password"
                    value={form.password_confirmation}
                    onChange={updateField("password_confirmation")}
                    className="h-11 w-full rounded-xl border border-input bg-background px-4 text-sm outline-none transition-all focus:border-primary/40 focus:ring-2 focus:ring-primary/20"
                    placeholder="Repeat password"
                    required
                  />
                </div>
              )}

              {error && (
                <div className="rounded-xl border border-destructive/20 bg-destructive/10 px-4 py-3 text-sm text-destructive">
                  {error}
                </div>
              )}

              <Button type="submit" disabled={submitting} className="h-11 w-full gradient-primary text-primary-foreground shadow-clinical">
                {submitting ? "Please wait..." : mode === "login" ? "Sign in" : "Create account"}
              </Button>
            </form>

            <div className="mt-6 rounded-2xl border border-border bg-muted/40 p-4 text-sm text-muted-foreground">
              <div className="font-semibold text-foreground">Demo access</div>
              <p className="mt-1">Admin: admin@medicare.test / password. Doctor: sarah@medicare.test / password.</p>
              <p className="mt-1">Patient signup will create a customer account only.</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Auth;
