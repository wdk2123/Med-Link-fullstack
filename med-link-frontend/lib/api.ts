import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

type BackendResponse<T = unknown> = {
  success?: boolean;
  message?: string;
  token?: string;
  data?: T;
};

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

const normalizeMedicine = (medicine: Record<string, unknown>) => ({
  ...medicine,
  pharmacy: medicine.pharmacy ?? medicine.pharmacyId,
});

const unwrapBackendResponse = (body: BackendResponse) => {
  if (!body || typeof body !== 'object' || !('success' in body)) {
    return body;
  }

  if (
    body.token &&
    body.data &&
    typeof body.data === 'object' &&
    !Array.isArray(body.data)
  ) {
    return {
      token: body.token,
      ...(body.data as Record<string, unknown>),
      message: body.message,
    };
  }

  if (Array.isArray(body.data)) {
    return body.data.map((item) =>
      item && typeof item === 'object' && ('pharmacyId' in item || 'pharmacy' in item)
        ? normalizeMedicine(item as Record<string, unknown>)
        : item
    );
  }

  if (body.data !== undefined) {
    return body.data;
  }

  return body;
};

api.interceptors.response.use(
  (response) => {
    response.data = unwrapBackendResponse(response.data as BackendResponse);
    return response;
  },
  (error) => {
    const backendMessage = error?.response?.data?.message;
    if (backendMessage && error.response?.data) {
      error.response.data = { message: backendMessage };
    }
    return Promise.reject(error);
  }
);

const normalizeError = (error: unknown) => {
  if (axios.isAxiosError(error) && error.response?.data) {
    return Promise.reject(error);
  }

  return Promise.reject({
    ...(typeof error === 'object' && error !== null ? error : {}),
    response: {
      status: 500,
      data: {
        message: 'Unable to reach the backend. Check NEXT_PUBLIC_API_URL in your frontend environment.',
      },
    },
  });
};

const normalizeAuthResponse = (response: any) => {
  const body = response?.data ?? {};
  const nested = body?.data ?? body;

  return {
    ...response,
    data: {
      token: body?.token ?? nested?.token ?? null,
      username: nested?.username ?? body?.username ?? null,
      role: nested?.role ?? body?.role ?? null,
      message: body?.message ?? nested?.message ?? 'Authentication successful',
    },
  };
};

export const authAPI = {
  register: async (username: string, password: string, role: string) => {
    try {
      const response = await api.post('/auth/register', { username, password, role });
      return normalizeAuthResponse(response);
    } catch (error) {
      return normalizeError(error);
    }
  },

  login: async (username: string, password: string) => {
    try {
      const response = await api.post('/auth/login', { username, password });
      return normalizeAuthResponse(response);
    } catch (error) {
      return normalizeError(error);
    }
  },
};

export const medicineAPI = {
  getAll: async (search?: string) => {
    const params = search ? { search } : undefined;
    return api.get('/medicines', { params }).catch(normalizeError);
  },

  add: async (data: { name: string; price: number; quantity: number; expiryDate: string }) =>
    api.post('/medicines', data).catch(normalizeError),

  update: async (id: string, data: Partial<{ price: number; quantity: number }>) =>
    api.put(`/medicines/${id}`, data).catch(normalizeError),

  delete: async (id: string) => api.delete(`/medicines/${id}`).catch(normalizeError),
};

export const reservationAPI = {
  create: async (data: { patientName: string; patientPhone: string; medicineId: string }) =>
    api.post('/reservations', data).catch(normalizeError),

  getReceived: async () => api.get('/reservations').catch(normalizeError),
};

export const pharmacyAPI = {
  create: async (data: { pharmacyName: string; licenseNumber: string; location: string }) =>
    api.post('/pharmacies', data).catch(normalizeError),
};

export const adminAPI = {
  getUnverifiedPharmacies: async () =>
    api.get('/admin/pharmacies/unverified').catch(normalizeError),

  verifyPharmacy: async (id: string) =>
    api.put(`/admin/pharmacies/${id}/verify`).catch(normalizeError),
};

export default { authAPI, medicineAPI, reservationAPI, pharmacyAPI, adminAPI };
