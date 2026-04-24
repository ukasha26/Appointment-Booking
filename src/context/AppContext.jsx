import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import {
  createCustomerAppointment,
  fetchAppointmentsByUiRole,
  fetchAvailabilitySlots,
  fetchCurrentUser,
  fetchServicesForUiRole,
  fetchStaffForBooking,
  getStoredToken,
  loginWithCredentials,
  logoutAccount,
  registerCustomerAccount,
  setStoredToken,
  updateAppointmentStatusByUiRole,
} from "@/lib/api";

import doc1 from "@/assets/doctors/doctor-1.jpg";
import doc2 from "@/assets/doctors/doctor-2.jpg";
import doc3 from "@/assets/doctors/doctor-3.jpg";
import doc4 from "@/assets/doctors/doctor-4.jpg";
import doc5 from "@/assets/doctors/doctor-5.jpg";
import doc6 from "@/assets/doctors/doctor-6.jpg";

const Ctx = createContext(null);

const seedDoctorTemplates = [
  { id: "d1", name: "Dr. Sarah Chen", department: "Cardiology", title: "Cardiologist", rating: 4.9, experience: 12, avatarColor: "from-sky-400 to-blue-600", photo: doc1 },
  { id: "d2", name: "Dr. Marcus Reed", department: "Neurology", title: "Neurologist", rating: 4.8, experience: 15, avatarColor: "from-indigo-400 to-blue-700", photo: doc2 },
  { id: "d3", name: "Dr. Priya Anand", department: "Pediatrics", title: "Pediatrician", rating: 5.0, experience: 9, avatarColor: "from-cyan-400 to-sky-600", photo: doc3 },
  { id: "d4", name: "Dr. James Holloway", department: "Orthopedics", title: "Orthopedic Surgeon", rating: 4.7, experience: 18, avatarColor: "from-blue-500 to-indigo-700", photo: doc4 },
  { id: "d5", name: "Dr. Elena Park", department: "Dermatology", title: "Dermatologist", rating: 4.9, experience: 10, avatarColor: "from-teal-400 to-cyan-600", photo: doc5 },
  { id: "d6", name: "Dr. Omar Hassan", department: "General Medicine", title: "General Physician", rating: 4.8, experience: 14, avatarColor: "from-blue-400 to-sky-700", photo: doc6 },
];

const seedDepartments = [
  { id: "dep1", name: "Cardiology", description: "Heart and vascular care", doctors: 8 },
  { id: "dep2", name: "Neurology", description: "Brain and nervous system", doctors: 6 },
  { id: "dep3", name: "Pediatrics", description: "Children's health", doctors: 12 },
  { id: "dep4", name: "Orthopedics", description: "Bones, joints & muscles", doctors: 7 },
  { id: "dep5", name: "Dermatology", description: "Skin, hair & nails", doctors: 5 },
  { id: "dep6", name: "General Medicine", description: "Primary care", doctors: 15 },
];

const seedAppointments = [];

const normalizeAppointmentsForRole = (appointments, role) => {
  if (role !== "patient") {
    return appointments;
  }

  return appointments.map((appointment) => ({
    ...appointment,
    patientName: "You",
  }));
};

const mapServicesToDepartments = (services, doctorsCount) => {
  if (!services.length) {
    return seedDepartments;
  }

  return services.map((service, index) => ({
    id: `dep-${service.id}`,
    name: service.title,
    description: service.description ?? "Specialist consultation",
    doctors: Math.max(1, doctorsCount - (index % 2)),
  }));
};

const mergeStaffIntoDoctors = (staff) => {
  if (!staff.length) {
    return [];
  }

  return staff.map((staffMember, index) => {
    const template = seedDoctorTemplates[index % seedDoctorTemplates.length];

    return {
      ...template,
      id: staffMember.id,
      name: staffMember.name,
      backendId: staffMember.id,
      availableSlotsCount: staffMember.available_slots_count ?? 0,
    };
  });
};

const toUiRole = (role) => {
  if (role === "doctor") {
    return "doctor";
  }

  if (role === "admin") {
    return "admin";
  }

  return "patient";
};

export const AppProvider = ({ children }) => {
  const [role, setRole] = useState("patient");
  const [token, setToken] = useState(getStoredToken());
  const [currentUser, setCurrentUser] = useState(null);
  const [appointments, setAppointments] = useState(seedAppointments);
  const [services, setServices] = useState([]);
  const [doctors, setDoctors] = useState(seedDoctorTemplates);
  const [departments, setDepartments] = useState(seedDepartments);
  const [availableSlots, setAvailableSlots] = useState([]);
  const [isSyncing, setIsSyncing] = useState(Boolean(token));
  const initialTokenRef = useRef(token);

  const resetLocalData = useCallback(() => {
    setAppointments(seedAppointments);
    setServices([]);
    setAvailableSlots([]);
    setDoctors(seedDoctorTemplates);
    setDepartments(seedDepartments);
  }, []);

  const syncRoleData = useCallback(async (sessionToken, selectedRole) => {
    setIsSyncing(true);

    try {
      const [roleAppointments, roleServices] = await Promise.all([
        fetchAppointmentsByUiRole(sessionToken, selectedRole),
        selectedRole === "doctor"
          ? Promise.resolve([])
          : fetchServicesForUiRole(sessionToken, selectedRole),
      ]);

      setAppointments(normalizeAppointmentsForRole(roleAppointments, selectedRole));
      setServices(roleServices);

      if (selectedRole === "patient") {
        const staff = await fetchStaffForBooking(sessionToken);
        const doctorsFromApi = mergeStaffIntoDoctors(staff);

        if (doctorsFromApi.length) {
          setDoctors(doctorsFromApi);
        }

        setDepartments(mapServicesToDepartments(roleServices, doctorsFromApi.length || 3));
      }

      if (selectedRole === "admin") {
        setDepartments(mapServicesToDepartments(roleServices, seedDoctorTemplates.length));
      }

      if (selectedRole === "doctor") {
        setDepartments(seedDepartments);
      }
    } catch (error) {
      console.error(error);
      toast.error("Session ended. Please sign in again.");
      setStoredToken(null);
      setToken(null);
      setCurrentUser(null);
      setRole("patient");
      resetLocalData();
    } finally {
      setIsSyncing(false);
    }
  }, [resetLocalData]);

  const clearSession = useCallback(() => {
    setStoredToken(null);
    setToken(null);
    setCurrentUser(null);
    setRole("patient");
    resetLocalData();
  }, [resetLocalData]);

  const applySession = useCallback(async (sessionToken, user) => {
    const nextRole = toUiRole(user.ui_role ?? user.role);

    setStoredToken(sessionToken);
    setToken(sessionToken);
    setCurrentUser(user);
    setRole(nextRole);

    void syncRoleData(sessionToken, nextRole);
  }, [syncRoleData]);

  useEffect(() => {
    let mounted = true;
    const bootstrapToken = initialTokenRef.current;

    const bootstrap = async () => {
      if (!bootstrapToken) {
        resetLocalData();
        return;
      }

      setIsSyncing(true);

      try {
        const response = await fetchCurrentUser(bootstrapToken);

        if (!mounted) {
          return;
        }

        await applySession(bootstrapToken, response.user);
      } catch (error) {
        console.error(error);

        if (mounted) {
          clearSession();
        }
      } finally {
        if (mounted) {
          setIsSyncing(false);
        }
      }
    };

    bootstrap();

    return () => {
      mounted = false;
    };
  }, []);

  const login = useCallback(async ({ email, password }) => {
    const response = await loginWithCredentials({ email, password });
    await applySession(response.token, response.user);
    return response.user;
  }, [applySession]);

  const register = useCallback(async ({ name, email, password, password_confirmation }) => {
    const response = await registerCustomerAccount({
      name,
      email,
      password,
      password_confirmation,
    });

    await applySession(response.token, response.user);
    return response.user;
  }, [applySession]);

  const logout = useCallback(async () => {
    try {
      if (token) {
        await logoutAccount(token);
      }
    } catch (error) {
      console.error(error);
    } finally {
      clearSession();
    }
  }, [clearSession, token]);

  const refreshAppointments = useCallback(async () => {
    if (!token) {
      return;
    }

    try {
      const nextAppointments = await fetchAppointmentsByUiRole(token, role);
      setAppointments(normalizeAppointmentsForRole(nextAppointments, role));
    } catch (error) {
      console.error(error);
    }
  }, [role, token]);

  const loadAvailabilitySlots = useCallback(async (staffId, slotDate) => {
    if (!token || !staffId || !slotDate) {
      setAvailableSlots([]);
      return [];
    }

    try {
      const slots = await fetchAvailabilitySlots(token, staffId, slotDate);
      setAvailableSlots(slots);
      return slots;
    } catch (error) {
      console.error(error);
      toast.error(error.message);
      setAvailableSlots([]);
      return [];
    }
  }, [token]);

  const addAppointment = useCallback(async ({ serviceId, slotId, reason }) => {
    if (!token) {
      throw new Error("Please authenticate first.");
    }

    const created = await createCustomerAppointment(token, {
      service_id: serviceId,
      slot_id: slotId,
      notes: reason || null,
    });

    const normalized = normalizeAppointmentsForRole([created], role)[0];

    setAppointments((prev) => [normalized, ...prev]);
    setAvailableSlots((prev) => prev.filter((slot) => slot.id !== slotId));

    return normalized;
  }, [role, token]);

  const updateStatus = useCallback(async (id, status) => {
    if (!token) {
      throw new Error("Please authenticate first.");
    }

    const updated = await updateAppointmentStatusByUiRole(token, role, id, status);
    const normalized = normalizeAppointmentsForRole([updated], role)[0];

    setAppointments((prev) => prev.map((appointment) =>
      appointment.id === id ? normalized : appointment
    ));

    return normalized;
  }, [role, token]);

  const value = useMemo(
    () => ({
      role,
      token,
      currentUser,
      appointments,
      services,
      doctors,
      departments,
      availableSlots,
      isSyncing,
      login,
      register,
      logout,
      addAppointment,
      updateStatus,
      refreshAppointments,
      loadAvailabilitySlots,
    }),
    [
      role,
      token,
      currentUser,
      appointments,
      services,
      doctors,
      departments,
      availableSlots,
      isSyncing,
      login,
      register,
      logout,
      addAppointment,
      updateStatus,
      refreshAppointments,
      loadAvailabilitySlots,
    ]
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
};

export const useApp = () => {
  const ctx = useContext(Ctx);

  if (!ctx) {
    throw new Error("useApp must be used inside AppProvider");
  }

  return ctx;
};
