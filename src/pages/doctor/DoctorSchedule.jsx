import { useEffect, useState } from "react";
import { useApp } from "@/context/AppContext";
import { PageHeader, StatusPill } from "@/components/dashboard/Shared";
import { Button } from "@/components/ui/button";
import { Plus, Trash2, Clock } from "lucide-react";
import { toast } from "sonner";
import {
  createStaffAvailabilitySlot,
  deleteStaffAvailabilitySlot,
  fetchStaffAvailabilitySlots,
} from "@/lib/api";

const today = new Date().toISOString().slice(0, 10);

const DoctorSchedule = () => {
  const { token } = useApp();

  const [slotDate, setSlotDate] = useState(today);
  const [startTime, setStartTime] = useState("09:00");
  const [endTime, setEndTime] = useState("09:30");
  const [slots, setSlots] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const loadSlots = async () => {
    if (!token) {
      return;
    }

    setIsLoading(true);

    try {
      const list = await fetchStaffAvailabilitySlots(token, slotDate);
      setSlots(list);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadSlots();
  }, [slotDate, token]);

  const addSlot = async () => {
    if (!token) {
      return;
    }

    try {
      setIsSaving(true);

      await createStaffAvailabilitySlot(token, {
        slot_date: slotDate,
        start_time: startTime,
        end_time: endTime,
      });

      toast.success("Availability slot created");
      await loadSlots();
    } catch (error) {
      toast.error(error.message);
    } finally {
      setIsSaving(false);
    }
  };

  const removeSlot = async (slotId) => {
    if (!token) {
      return;
    }

    try {
      await deleteStaffAvailabilitySlot(token, slotId);
      toast.success("Slot deleted");
      await loadSlots();
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div>
      <PageHeader title="My Schedule" subtitle="Create and manage your appointment availability slots." />

      <div className="mb-5 rounded-2xl border border-border bg-card p-5 shadow-sm">
        <div className="grid gap-3 md:grid-cols-[1fr_140px_140px_auto] md:items-end">
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Date</label>
            <input
              type="date"
              value={slotDate}
              onChange={(e) => setSlotDate(e.target.value)}
              className="mt-1 h-10 w-full rounded-lg border border-input bg-background px-3 text-sm" />

          </div>
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Start</label>
            <input
              type="time"
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
              className="mt-1 h-10 w-full rounded-lg border border-input bg-background px-3 text-sm" />

          </div>
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">End</label>
            <input
              type="time"
              value={endTime}
              onChange={(e) => setEndTime(e.target.value)}
              className="mt-1 h-10 w-full rounded-lg border border-input bg-background px-3 text-sm" />

          </div>
          <Button onClick={addSlot} disabled={isSaving} className="h-10 gradient-primary text-primary-foreground">
            <Plus className="mr-1 h-4 w-4" /> {isSaving ? "Saving..." : "Add slot"}
          </Button>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
        <div className="hidden grid-cols-[1fr_1fr_1fr_auto] gap-4 border-b border-border bg-muted/40 px-5 py-3 text-[11px] font-bold uppercase tracking-wider text-muted-foreground md:grid">
          <div>Start</div>
          <div>End</div>
          <div>Status</div>
          <div className="text-right">Actions</div>
        </div>
        <div className="divide-y divide-border">
          {isLoading && <div className="p-10 text-center text-sm text-muted-foreground">Loading slots...</div>}
          {!isLoading && slots.length === 0 && <div className="p-10 text-center text-sm text-muted-foreground">No slots found for this date.</div>}
          {!isLoading && slots.map((slot) =>
            <div key={slot.id} className="grid gap-3 p-4 md:grid-cols-[1fr_1fr_1fr_auto] md:items-center md:px-5">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <Clock className="h-4 w-4 text-primary" />
                {slot.start_at?.slice(11, 16) ?? "--:--"}
              </div>
              <div className="text-sm text-muted-foreground">{slot.end_at?.slice(11, 16) ?? "--:--"}</div>
              <div><StatusPill status={slot.status === "booked" ? "approved" : slot.status} /></div>
              <div className="flex justify-end">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => removeSlot(slot.id)}
                  className="text-destructive hover:bg-destructive-soft hover:text-destructive">

                  <Trash2 className="mr-1 h-3.5 w-3.5" /> Delete
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DoctorSchedule;
