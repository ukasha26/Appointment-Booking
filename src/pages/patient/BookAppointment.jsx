import { useEffect, useMemo, useState } from "react";
import { useApp } from "@/context/AppContext";
import { PageHeader } from "@/components/dashboard/Shared";
import { Button } from "@/components/ui/button";
import {
  addMonths, eachDayOfInterval, endOfMonth, endOfWeek, format,
  isSameDay, isSameMonth, startOfMonth, startOfWeek, isBefore, startOfDay,
} from "date-fns";
import { ChevronLeft, ChevronRight, CheckCircle2, Stethoscope, CalendarDays, Clock, Sparkles, ArrowLeft, ArrowRight, Star } from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { useNavigate } from "react-router-dom";

const Step = ({ n, label, current }) =>
  <div className="flex items-center gap-2">
    <div className={cn(
      "flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold transition-all",
      current > n ? "bg-success text-success-foreground" :
      current === n ? "gradient-primary text-primary-foreground shadow-clinical" :
      "bg-muted text-muted-foreground",
    )}>
      {current > n ? <CheckCircle2 className="h-4 w-4" /> : n}
    </div>
    <span className={cn("hidden text-sm font-semibold sm:inline", current === n ? "text-foreground" : "text-muted-foreground")}>{label}</span>
  </div>;

const BookAppointment = () => {
  const {
    services,
    departments,
    doctors,
    availableSlots,
    loadAvailabilitySlots,
    addAppointment,
  } = useApp();

  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [serviceId, setServiceId] = useState(null);
  const [doctorId, setDoctorId] = useState(null);
  const [month, setMonth] = useState(new Date());
  const [date, setDate] = useState(null);
  const [slotId, setSlotId] = useState(null);
  const [time, setTime] = useState(null);
  const [reason, setReason] = useState("");
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const serviceOptions = useMemo(() => {
    if (services.length) {
      return services.map((service) => ({
        id: service.id,
        name: service.title,
        description: service.description ?? "Specialist consultation",
        doctors: doctors.length,
      }));
    }

    return departments;
  }, [departments, doctors.length, services]);

  const selectedService = serviceOptions.find((service) => String(service.id) === String(serviceId));
  const selectedDoctor = doctors.find((doctor) => String(doctor.id) === String(doctorId));

  const days = useMemo(() => {
    const start = startOfWeek(startOfMonth(month), { weekStartsOn: 0 });
    const end = endOfWeek(endOfMonth(month), { weekStartsOn: 0 });
    return eachDayOfInterval({ start, end });
  }, [month]);

  const today = startOfDay(new Date());

  useEffect(() => {
    const syncSlots = async () => {
      if (!selectedDoctor || !date) {
        return;
      }

      await loadAvailabilitySlots(selectedDoctor.backendId ?? selectedDoctor.id, format(date, "yyyy-MM-dd"));
      setSlotId(null);
      setTime(null);
    };

    syncSlots();
  }, [date, loadAvailabilitySlots, selectedDoctor]);

  const next = () => setStep((s) => Math.min(4, s + 1));
  const back = () => setStep((s) => Math.max(1, s - 1));

  const canNext =
    (step === 1 && !!serviceId) ||
    (step === 2 && !!doctorId) ||
    (step === 3 && !!date && !!slotId);

  const handleConfirm = async () => {
    if (!selectedDoctor || !selectedService || !date || !slotId) {
      return;
    }

    try {
      setIsSubmitting(true);

      const created = await addAppointment({
        serviceId: selectedService.id,
        slotId,
        reason: reason || "General consultation",
      });

      setConfirmed(true);

      toast.success("Appointment booked successfully!", {
        description: `${created.doctorName} · ${format(date, "MMM d, yyyy")} at ${created.time}`,
      });
    } catch (error) {
      toast.error(error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      <PageHeader title="Book an appointment" subtitle="Find your specialist and pick a time that works for you." />

      <div className="mb-8 flex items-center justify-between gap-2 rounded-2xl border border-border bg-card p-4 shadow-sm">
        <Step n={1} label="Service" current={step} />
        <div className="h-px flex-1 bg-border" />
        <Step n={2} label="Doctor" current={step} />
        <div className="h-px flex-1 bg-border" />
        <Step n={3} label="Date & Time" current={step} />
        <div className="h-px flex-1 bg-border" />
        <Step n={4} label="Confirm" current={step} />
      </div>

      <div className="rounded-2xl border border-border bg-card p-6 shadow-sm md:p-8">
        {step === 1 &&
          <div className="animate-fade-in">
            <h2 className="font-display text-xl font-bold">Choose a service</h2>
            <p className="text-sm text-muted-foreground">Select the treatment type you want to book.</p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {serviceOptions.map((service) => {
                const active = String(serviceId) === String(service.id);

                return (
                  <button
                    key={service.id}
                    onClick={() => setServiceId(service.id)}
                    className={cn(
                      "flex items-start gap-3 rounded-xl border p-4 text-left transition-all",
                      active ? "border-primary bg-primary-soft shadow-clinical" : "border-border bg-background hover:border-primary/30",
                    )}>

                    <div className={cn("flex h-10 w-10 items-center justify-center rounded-lg", active ? "gradient-primary text-primary-foreground" : "bg-primary-soft text-primary")}>
                      <Stethoscope className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="font-semibold">{service.name}</div>
                      <div className="text-xs text-muted-foreground">{service.description}</div>
                      <div className="mt-1 text-xs font-medium text-primary">{service.doctors} specialists</div>
                    </div>
                    {active && <CheckCircle2 className="h-5 w-5 text-primary" />}
                  </button>
                );
              })}
            </div>
          </div>
        }

        {step === 2 &&
          <div className="animate-fade-in">
            <h2 className="font-display text-xl font-bold">Choose your doctor</h2>
            <p className="text-sm text-muted-foreground">{selectedService?.name ?? "Specialist"} doctors available for booking.</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {doctors.map((doctor) => {
                const active = String(doctorId) === String(doctor.id);

                return (
                  <button
                    key={doctor.id}
                    onClick={() => setDoctorId(doctor.id)}
                    className={cn(
                      "flex items-center gap-4 rounded-xl border p-4 text-left transition-all",
                      active ? "border-primary bg-primary-soft shadow-clinical" : "border-border bg-background hover:border-primary/30",
                    )}>

                    <img src={doctor.photo} alt={doctor.name} loading="lazy" width={56} height={56} className="h-14 w-14 rounded-2xl object-cover ring-2 ring-border" />
                    <div className="min-w-0 flex-1">
                      <div className="font-semibold">{doctor.name}</div>
                      <div className="text-xs text-muted-foreground">{doctor.title} · {doctor.experience}+ yrs</div>
                      <div className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-warning">
                        <Star className="h-3 w-3 fill-warning" /> {doctor.rating}
                      </div>
                    </div>
                    {active && <CheckCircle2 className="h-5 w-5 text-primary" />}
                  </button>
                );
              })}
            </div>
          </div>
        }

        {step === 3 &&
          <div className="animate-fade-in">
            <h2 className="font-display text-xl font-bold">Pick a date & time</h2>
            <p className="text-sm text-muted-foreground">{selectedDoctor?.name} · {selectedService?.name}</p>

            <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_320px]">
              <div className="rounded-xl border border-border bg-background p-4">
                <div className="flex items-center justify-between">
                  <button onClick={() => setMonth(addMonths(month, -1))} className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border hover:bg-muted">
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <div className="font-display font-bold">{format(month, "MMMM yyyy")}</div>
                  <button onClick={() => setMonth(addMonths(month, 1))} className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border hover:bg-muted">
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
                <div className="mt-4 grid grid-cols-7 gap-1 text-center text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                  {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => <div key={d}>{d}</div>)}
                </div>
                <div className="mt-1 grid grid-cols-7 gap-1">
                  {days.map((d) => {
                    const inMonth = isSameMonth(d, month);
                    const past = isBefore(d, today);
                    const selected = date && isSameDay(d, date);
                    const isToday = isSameDay(d, today);

                    return (
                      <button
                        key={d.toISOString()}
                        disabled={past || !inMonth}
                        onClick={() => setDate(d)}
                        className={cn(
                          "relative aspect-square rounded-lg text-sm font-semibold transition-all",
                          !inMonth && "text-muted-foreground/30",
                          past && "cursor-not-allowed text-muted-foreground/40 line-through",
                          !past && inMonth && !selected && "hover:bg-primary-soft hover:text-primary",
                          selected && "gradient-primary text-primary-foreground shadow-clinical",
                          isToday && !selected && "ring-1 ring-primary/40",
                        )}>

                        {format(d, "d")}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-xl border border-border bg-background p-4">
                <div className="mb-3 flex items-center gap-2">
                  <Clock className="h-4 w-4 text-primary" />
                  <div className="text-sm font-bold">Available slots</div>
                </div>
                {!date && <div className="rounded-lg bg-muted p-4 text-center text-xs text-muted-foreground">Select a date to view times</div>}
                {date &&
                  <>
                    <div className="mb-3 text-xs text-muted-foreground">{format(date, "EEEE, MMM d")}</div>
                    {availableSlots.length === 0 &&
                      <div className="rounded-lg bg-muted p-4 text-center text-xs text-muted-foreground">
                        No free slots available for this date.
                      </div>
                    }
                    <div className="grid grid-cols-3 gap-2">
                      {availableSlots.map((slot) => {
                        const active = slotId === slot.id;
                        const slotTime = slot.time ?? "--:--";

                        return (
                          <button
                            key={slot.id}
                            onClick={() => {
                              setSlotId(slot.id);
                              setTime(slotTime);
                            }}
                            className={cn(
                              "rounded-lg border px-2 py-2 text-xs font-semibold transition-all",
                              !active && "border-border bg-card hover:border-primary hover:text-primary",
                              active && "border-primary gradient-primary text-primary-foreground shadow-clinical",
                            )}>

                            {slotTime}
                          </button>
                        );
                      })}
                    </div>
                  </>
                }
              </div>
            </div>
          </div>
        }

        {step === 4 && selectedDoctor && date && time &&
          <div className="animate-fade-in">
            <h2 className="font-display text-xl font-bold">Confirm your appointment</h2>
            <p className="text-sm text-muted-foreground">Review the details below before confirming.</p>

            <div className="mt-6 grid gap-5 md:grid-cols-2">
              <div className="rounded-xl border border-border bg-background p-5">
                <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Doctor</div>
                <div className="mt-2 flex items-center gap-3">
                  <img src={selectedDoctor.photo} alt={selectedDoctor.name} loading="lazy" width={48} height={48} className="h-12 w-12 rounded-xl object-cover ring-2 ring-border" />
                  <div>
                    <div className="font-semibold">{selectedDoctor.name}</div>
                    <div className="text-xs text-muted-foreground">{selectedDoctor.title}</div>
                  </div>
                </div>
              </div>
              <div className="rounded-xl border border-border bg-background p-5">
                <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">When</div>
                <div className="mt-2 flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-soft">
                    <CalendarDays className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <div className="font-semibold">{format(date, "EEEE, MMM d, yyyy")}</div>
                    <div className="text-xs text-muted-foreground">at {time}</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-5">
              <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Reason for visit (optional)</label>
              <textarea
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                rows={3}
                placeholder="Briefly describe your symptoms or reason for visiting..."
                className="mt-2 w-full rounded-xl border border-input bg-background p-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring/30" />

            </div>

            <div className="mt-5 flex items-start gap-2 rounded-xl bg-warning-soft p-3 text-xs text-warning">
              <Sparkles className="mt-0.5 h-4 w-4 shrink-0" />
              <div>You can reschedule or cancel up to 2 hours before your appointment.</div>
            </div>
          </div>
        }

        <div className="mt-8 flex items-center justify-between border-t border-border pt-6">
          <Button variant="outline" onClick={back} disabled={step === 1}>
            <ArrowLeft className="mr-1 h-4 w-4" /> Back
          </Button>
          {step < 4 ?
            <Button onClick={next} disabled={!canNext} className="gradient-primary text-primary-foreground shadow-clinical">
              Continue <ArrowRight className="ml-1 h-4 w-4" />
            </Button> :

            <Button onClick={() => setConfirmOpen(true)} disabled={isSubmitting} className="gradient-primary text-primary-foreground shadow-clinical">
              Confirm Appointment <CheckCircle2 className="ml-1 h-4 w-4" />
            </Button>
          }
        </div>
      </div>

      <Dialog open={confirmOpen} onOpenChange={(o) => { setConfirmOpen(o); if (!o && confirmed) navigate("/dashboard/my-appointments"); }}>
        <DialogContent>
          {!confirmed ?
            <>
              <DialogHeader>
                <DialogTitle>Confirm booking?</DialogTitle>
                <DialogDescription>
                  {selectedDoctor?.name} · {date && format(date, "MMM d, yyyy")} at {time}
                </DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <Button variant="outline" onClick={() => setConfirmOpen(false)} disabled={isSubmitting}>Cancel</Button>
                <Button onClick={handleConfirm} disabled={isSubmitting} className="gradient-primary text-primary-foreground">
                  {isSubmitting ? "Booking..." : "Yes, book it"}
                </Button>
              </DialogFooter>
            </> :

            <div className="py-2 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-success-soft">
                <CheckCircle2 className="h-7 w-7 text-success" />
              </div>
              <h3 className="mt-4 font-display text-xl font-bold">You're all set!</h3>
              <p className="mt-1 text-sm text-muted-foreground">A confirmation has been sent to your email.</p>
              <Button onClick={() => { setConfirmOpen(false); navigate("/dashboard/my-appointments"); }} className="mt-5 w-full gradient-primary text-primary-foreground">
                View my appointments
              </Button>
            </div>
          }
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default BookAppointment;
