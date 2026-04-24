import { Link } from "react-router-dom";
import { Logo } from "@/components/Logo";
import { RoleSwitcher } from "@/components/RoleSwitcher";
import { Button } from "@/components/ui/button";
import {
  Search, Calendar, Stethoscope, ShieldCheck, Clock,
  HeartPulse, Brain, Baby, Bone, Sparkles, Pill, ArrowRight,
  Star, CheckCircle2, MapPin, Phone, Award } from
"lucide-react";
import heroImg from "@/assets/hero-medical.jpg";
import { useApp } from "@/context/AppContext";
import { useNavigate } from "react-router-dom";

const departments = [
{ icon: HeartPulse, name: "Cardiology", desc: "Heart & vascular care", color: "text-rose-500", bg: "bg-rose-50" },
{ icon: Brain, name: "Neurology", desc: "Brain & nervous system", color: "text-indigo-500", bg: "bg-indigo-50" },
{ icon: Baby, name: "Pediatrics", desc: "Children's health", color: "text-cyan-500", bg: "bg-cyan-50" },
{ icon: Bone, name: "Orthopedics", desc: "Bones & joints", color: "text-amber-600", bg: "bg-amber-50" },
{ icon: Sparkles, name: "Dermatology", desc: "Skin & cosmetic care", color: "text-teal-500", bg: "bg-teal-50" },
{ icon: Pill, name: "General Medicine", desc: "Primary care", color: "text-blue-500", bg: "bg-blue-50" }];


const stats = [
{ value: "120+", label: "Specialist Doctors" },
{ value: "25k+", label: "Happy Patients" },
{ value: "30+", label: "Departments" },
{ value: "24/7", label: "Emergency Care" }];


const Landing = () => {
  const { doctors, token, currentUser } = useApp();
  const navigate = useNavigate();
  const dashboardTarget = token && currentUser ? "/dashboard" : "/auth";
  const bookingTarget = token && currentUser ? "/dashboard/book" : "/auth?mode=signup";

  return (
    <div className="min-h-screen bg-background">
      {/* Nav */}
      <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="container flex h-16 items-center justify-between gap-4">
          <Link to="/"><Logo /></Link>
          <nav className="hidden items-center gap-7 text-sm font-medium text-muted-foreground md:flex">
            <a href="#departments" className="transition-colors hover:text-foreground">Departments</a>
            <a href="#doctors" className="transition-colors hover:text-foreground">Doctors</a>
            <a href="#features" className="transition-colors hover:text-foreground">Features</a>
            <a href="#contact" className="transition-colors hover:text-foreground">Contact</a>
          </nav>
          <div className="flex items-center gap-2">
            <div className="hidden md:block"><RoleSwitcher compact /></div>
            {!currentUser &&
            <>
                <Button variant="outline" onClick={() => navigate("/auth?mode=login")}>
                  Sign in
                </Button>
                <Button variant="outline" onClick={() => navigate("/auth?mode=signup")}>
                  Sign up
                </Button>
              </>
            }
            <Button onClick={() => navigate(dashboardTarget)} className="gradient-primary text-primary-foreground shadow-clinical hover:opacity-95">
              Open Dashboard <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-grid opacity-40" />
        <div className="absolute right-0 top-0 -z-10 h-[600px] w-[600px] rounded-full bg-primary/10 blur-3xl" />
        <div className="container grid gap-10 py-16 md:py-24 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col justify-center animate-fade-in">
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-primary/20 bg-primary-soft px-3 py-1 text-xs font-semibold text-primary">
              <ShieldCheck className="h-3.5 w-3.5" /> Trusted by 25,000+ patients
            </div>
            <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight md:text-5xl lg:text-6xl">
              Your health, <span className="bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent">scheduled simply.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
              Book appointments with top specialists in seconds. Manage your visits, view records, and connect with care — all in one professional platform.
            </p>

            {/* Search */}
            <div className="mt-7 rounded-2xl border border-border bg-card p-3 shadow-clinical-lg">
              <div className="grid gap-2 md:grid-cols-[1fr_1fr_auto]">
                <div className="relative">
                  <Stethoscope className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <input className="h-12 w-full rounded-xl border border-input bg-background pl-9 pr-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring/30" placeholder="Doctor, specialty, condition…" />
                </div>
                <div className="relative">
                  <MapPin className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <input className="h-12 w-full rounded-xl border border-input bg-background pl-9 pr-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring/30" placeholder="Location" />
                </div>
                <Button onClick={() => navigate(bookingTarget)} className="h-12 gradient-primary px-6 text-primary-foreground shadow-clinical">
                  <Search className="mr-2 h-4 w-4" /> Search
                </Button>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
              {["Same-day booking", "Verified specialists", "Insurance accepted"].map((t) =>
              <div key={t} className="inline-flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-success" /> {t}</div>
              )}
            </div>
          </div>

          {/* Hero card */}
          <div className="relative">
            <div className="absolute -inset-4 -z-10 rounded-3xl bg-gradient-to-br from-primary/20 to-primary-glow/10 blur-2xl" />
            <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-clinical-lg">
              <img src={heroImg} alt="Modern hospital reception" width={1600} height={1024} className="h-72 w-full object-cover md:h-96" />
              <div className="space-y-3 p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-sky-400 to-blue-600 text-sm font-bold text-primary-foreground">SC</div>
                    <div>
                      <div className="text-sm font-semibold">Dr. Sarah Chen</div>
                      <div className="text-xs text-muted-foreground">Cardiologist · 12 yrs</div>
                    </div>
                  </div>
                  <div className="inline-flex items-center gap-1 rounded-full bg-warning-soft px-2 py-1 text-xs font-semibold text-warning">
                    <Star className="h-3 w-3 fill-warning" /> 4.9
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {["09:30", "10:30", "14:00", "15:30"].map((t) =>
                  <span key={t} className="rounded-lg border border-primary/20 bg-primary-soft px-3 py-1.5 text-xs font-semibold text-primary">{t}</span>
                  )}
                </div>
                <Button onClick={() => navigate(bookingTarget)} className="w-full gradient-primary text-primary-foreground">
                  Book this slot <ArrowRight className="ml-1 h-4 w-4" />
                </Button>
              </div>
            </div>
            <div className="absolute -bottom-6 -left-6 hidden rounded-2xl border border-border bg-card p-4 shadow-clinical-lg md:block">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-success-soft"><Award className="h-5 w-5 text-success" /></div>
                <div>
                  <div className="text-sm font-bold">JCI Accredited</div>
                  <div className="text-xs text-muted-foreground">International quality standards</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-border bg-card">
        <div className="container grid grid-cols-2 gap-8 py-10 md:grid-cols-4">
          {stats.map((s) =>
          <div key={s.label} className="text-center">
              <div className="font-display text-3xl font-extrabold text-primary md:text-4xl">{s.value}</div>
              <div className="mt-1 text-xs font-medium uppercase tracking-wider text-muted-foreground">{s.label}</div>
            </div>
          )}
        </div>
      </section>

      {/* Departments */}
      <section id="departments" className="container py-16 md:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <div className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Specialties</div>
          <h2 className="mt-3 font-display text-3xl font-bold md:text-4xl">Explore our departments</h2>
          <p className="mt-3 text-muted-foreground">From routine checkups to specialized treatments, our experts cover every aspect of your health.</p>
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {departments.map((d) => {
            const Icon = d.icon;
            return (
              <button
                key={d.name}
                onClick={() => navigate(bookingTarget)}
                className="group flex items-start gap-4 rounded-2xl border border-border bg-card p-5 text-left shadow-sm transition-all hover:-translate-y-1 hover:border-primary/30 hover:shadow-clinical-lg">
                
                <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${d.bg}`}>
                  <Icon className={`h-6 w-6 ${d.color}`} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <div className="font-semibold">{d.name}</div>
                    <ArrowRight className="h-4 w-4 text-muted-foreground transition-all group-hover:translate-x-0.5 group-hover:text-primary" />
                  </div>
                  <div className="mt-1 text-sm text-muted-foreground">{d.desc}</div>
                </div>
              </button>);

          })}
        </div>
      </section>

      {/* Doctors */}
      <section id="doctors" className="border-t border-border bg-secondary/40 py-16 md:py-24">
        <div className="container">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Our Team</div>
              <h2 className="mt-3 font-display text-3xl font-bold md:text-4xl">Meet our specialists</h2>
            </div>
            <Button variant="outline" onClick={() => navigate("/dashboard/doctors")}>View all doctors</Button>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {doctors.slice(0, 6).map((d) =>
            <div key={d.id} className="rounded-2xl border border-border bg-card p-5 shadow-sm transition-all hover:shadow-clinical-lg">
                <div className="flex items-center gap-4">
                  <img src={d.photo} alt={d.name} loading="lazy" width={56} height={56} className="h-14 w-14 rounded-2xl object-cover ring-2 ring-border" />
                  <div className="min-w-0">
                    <div className="font-semibold">{d.name}</div>
                    <div className="text-sm text-muted-foreground">{d.title}</div>
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-between text-sm">
                  <span className="rounded-full bg-primary-soft px-2.5 py-1 text-xs font-semibold text-primary">{d.department}</span>
                  <div className="inline-flex items-center gap-1 text-xs font-semibold text-warning">
                    <Star className="h-3.5 w-3.5 fill-warning" /> {d.rating}
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-border pt-4 text-xs text-muted-foreground">
                  <span>{d.experience}+ yrs experience</span>
                  <button onClick={() => navigate(bookingTarget)} className="font-semibold text-primary hover:underline">Book →</button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="container py-16 md:py-24">
        <div className="grid gap-6 md:grid-cols-3">
          {[
          { icon: Calendar, title: "Smart Scheduling", desc: "Real-time availability with conflict-free booking across all departments." },
          { icon: Clock, title: "24/7 Access", desc: "Book, reschedule, or cancel anytime from any device." },
          { icon: ShieldCheck, title: "Secure & Private", desc: "Your medical data is protected with enterprise-grade encryption." }].
          map((f) => {
            const Icon = f.icon;
            return (
              <div key={f.title} className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl gradient-primary shadow-glow">
                  <Icon className="h-5 w-5 text-primary-foreground" />
                </div>
                <h3 className="mt-5 text-lg font-bold">{f.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
              </div>);

          })}
        </div>
      </section>

      {/* CTA */}
      <section id="contact" className="container pb-20">
        <div className="relative overflow-hidden rounded-3xl gradient-hero p-8 text-primary-foreground shadow-clinical-lg md:p-14">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
          <div className="grid gap-8 md:grid-cols-2 md:items-center">
            <div>
              <h2 className="font-display text-3xl font-bold md:text-4xl">Ready to take care of your health?</h2>
              <p className="mt-4 max-w-lg text-primary-foreground/85">Join thousands of patients who trust MediCare Pro for their healthcare needs.</p>
            </div>
            <div className="flex flex-wrap gap-3 md:justify-end">
              <Button onClick={() => navigate(bookingTarget)} className="bg-white text-primary hover:bg-white/95">
                Book Appointment <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
              <Button variant="outline" className="border-white/40 bg-transparent text-primary-foreground hover:bg-white/10 hover:text-primary-foreground">
                <Phone className="mr-2 h-4 w-4" /> +1 (800) MEDICARE
              </Button>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-border bg-card py-8">
        <div className="container flex flex-col items-center justify-between gap-4 text-sm text-muted-foreground md:flex-row">
          <Logo />
          <div>© {new Date().getFullYear()} MediCare Pro. All rights reserved.</div>
        </div>
      </footer>
    </div>);

};

export default Landing;