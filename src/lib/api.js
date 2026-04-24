const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "/api";

export const demoCredentialsByUiRole = {
  patient: { email: "alex@medicare.test", password: "password" },
  doctor: { email: "sarah@medicare.test", password: "password" },
  admin: { email: "admin@medicare.test", password: "password" },
};

function buildUrl(path, query = {}) {
  const url = new URL(`${API_BASE_URL}${path}`, window.location.origin);

  Object.entries(query).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      url.searchParams.set(key, value);
    }
  });

  return url.toString();
}

async function apiRequest(path, options = {}) {
  const {
    method = "GET",
    token,
    body,
    query,
    signal,
  } = options;

  const headers = {
    Accept: "application/json",
  };

  if (body !== undefined) {
    headers["Content-Type"] = "application/json";
  }

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(buildUrl(path, query), {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
    signal,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message ?? "API request failed.");
  }

  return data;
}

export function getStoredToken() {
  return null;
}

export function setStoredToken(token) {
  void token;
}

export async function loginWithCredentials(credentials) {
  return apiRequest("/auth/login", {
    method: "POST",
    body: credentials,
  });
}

export async function registerCustomerAccount(payload) {
  return apiRequest("/auth/register", {
    method: "POST",
    body: payload,
  });
}

export async function fetchCurrentUser(token) {
  return apiRequest("/auth/me", {
    token,
  });
}

export async function logoutAccount(token) {
  return apiRequest("/auth/logout", {
    method: "POST",
    token,
  });
}

export async function loginAsUiRole(role) {
  const credentials = demoCredentialsByUiRole[role];

  if (!credentials) {
    throw new Error("Unsupported role selected.");
  }

  return apiRequest("/auth/login", {
    method: "POST",
    body: credentials,
  });
}

export async function fetchAppointmentsByUiRole(token, role) {
  if (role === "patient") {
    const data = await apiRequest("/customer/appointments", { token });
    return data.appointments ?? [];
  }

  if (role === "doctor") {
    const data = await apiRequest("/staff/appointments", { token });
    return data.appointments ?? [];
  }

  const data = await apiRequest("/admin/appointments", { token });
  return data.appointments ?? [];
}

export async function fetchServicesForUiRole(token, role) {
  if (role === "admin") {
    const data = await apiRequest("/admin/services", { token });
    return data.services ?? [];
  }

  const data = await apiRequest("/customer/services", { token });
  return data.services ?? [];
}

export async function fetchStaffForBooking(token, slotDate) {
  const data = await apiRequest("/customer/staff", {
    token,
    query: {
      slot_date: slotDate,
    },
  });

  return data.staff ?? [];
}

export async function fetchAvailabilitySlots(token, staffId, slotDate) {
  const data = await apiRequest("/customer/availability-slots", {
    token,
    query: {
      staff_id: staffId,
      slot_date: slotDate,
    },
  });

  return data.availability_slots ?? [];
}

export async function createCustomerAppointment(token, payload) {
  const data = await apiRequest("/customer/appointments", {
    method: "POST",
    token,
    body: payload,
  });

  return data.appointment;
}

export async function updateAppointmentStatusByUiRole(token, role, appointmentId, status) {
  if (role === "patient") {
    if (status !== "cancelled") {
      throw new Error("Customers can only cancel appointments.");
    }

    const data = await apiRequest(`/customer/appointments/${appointmentId}/cancel`, {
      method: "PATCH",
      token,
    });

    return data.appointment;
  }

  if (role === "doctor") {
    const data = await apiRequest(`/staff/appointments/${appointmentId}/status`, {
      method: "PATCH",
      token,
      body: { status },
    });

    return data.appointment;
  }

  const data = await apiRequest(`/admin/appointments/${appointmentId}/status`, {
    method: "PATCH",
    token,
    body: { status },
  });

  return data.appointment;
}

export async function fetchStaffAvailabilitySlots(token, slotDate) {
  const data = await apiRequest("/staff/availability-slots", {
    token,
    query: {
      slot_date: slotDate,
    },
  });

  return data.availability_slots ?? [];
}

export async function createStaffAvailabilitySlot(token, payload) {
  const data = await apiRequest("/staff/availability-slots", {
    method: "POST",
    token,
    body: payload,
  });

  return data.availability_slot;
}

export async function deleteStaffAvailabilitySlot(token, slotId) {
  await apiRequest(`/staff/availability-slots/${slotId}`, {
    method: "DELETE",
    token,
  });
}
