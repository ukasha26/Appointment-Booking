import { Routes, Route, Navigate } from "react-router-dom";
import { useApp } from "@/context/AppContext";
import { DashboardLayout } from "@/components/DashboardLayout";

import PatientOverview from "@/pages/patient/PatientOverview";
import BookAppointment from "@/pages/patient/BookAppointment";
import MyAppointments from "@/pages/patient/MyAppointments";
import FindDoctors from "@/pages/patient/FindDoctors";

import DoctorOverview from "@/pages/doctor/DoctorOverview";
import DoctorSchedule from "@/pages/doctor/DoctorSchedule";
import DoctorPatients from "@/pages/doctor/DoctorPatients";

import AdminOverview from "@/pages/admin/AdminOverview";
import AdminDoctors from "@/pages/admin/AdminDoctors";
import AdminDepartments from "@/pages/admin/AdminDepartments";
import AdminAppointments from "@/pages/admin/AdminAppointments";
import AdminSettings from "@/pages/admin/AdminSettings";

const Dashboard = () => {
  const { role, token, currentUser, isSyncing } = useApp();

  if (token && !currentUser && isSyncing) {
    return <div className="flex min-h-screen items-center justify-center bg-background text-sm text-muted-foreground">Loading dashboard...</div>;
  }

  if (!token || !currentUser) {
    return <Navigate to="/auth" replace />;
  }

  return (
    <DashboardLayout>
      <Routes>
        {role === "patient" &&
        <>
            <Route index element={<PatientOverview />} />
            <Route path="book" element={<BookAppointment />} />
            <Route path="my-appointments" element={<MyAppointments />} />
            <Route path="doctors" element={<FindDoctors />} />
          </>
        }
        {role === "doctor" &&
        <>
            <Route index element={<DoctorOverview />} />
            <Route path="schedule" element={<DoctorSchedule />} />
            <Route path="patients" element={<DoctorPatients />} />
          </>
        }
        {role === "admin" &&
        <>
            <Route index element={<AdminOverview />} />
            <Route path="doctors-admin" element={<AdminDoctors />} />
            <Route path="departments" element={<AdminDepartments />} />
            <Route path="appointments-admin" element={<AdminAppointments />} />
            <Route path="settings" element={<AdminSettings />} />
          </>
        }
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </DashboardLayout>);

};

export default Dashboard;