const getApiBase = () => {
  // Preferred: configure in Vite env
  // .env: VITE_API_BASE="http://localhost:xxxx"
  return import.meta?.env?.VITE_API_BASE || '';
};

const apiBase = getApiBase();

async function handleResponse(res) {
  if (!res.ok) {
    let msg = `Request failed with status ${res.status}`;
    try {
      const text = await res.text();
      if (text) msg = text;
    } catch {
      // ignore
    }
    throw new Error(msg);
  }
  // Some endpoints may return empty body
  const contentType = res.headers.get('content-type') || '';
  if (contentType.includes('application/json')) return res.json();
  return null;
}

async function apiFetch(path, { method = 'GET', body, headers = {} } = {}) {
  const url = `${apiBase}${path}`;
  const res = await fetch(url, {
    method,
    headers: {
      ...(body ? { 'Content-Type': 'application/json' } : {}),
      ...headers,
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  return handleResponse(res);
}

export const api = {
  auth: {
    signup: (payload) => apiFetch('/api/auth/signup', { method: 'POST', body: payload }),
    login: (payload) => apiFetch('/api/auth/login', { method: 'POST', body: payload }),
  },

  admin: {
    stats: () => apiFetch('/api/admin/stats', { method: 'GET' }),

    users: {
      list: () => apiFetch('/api/admin/users', { method: 'GET' }),
      delete: (id) => apiFetch(`/api/admin/users/${id}`, { method: 'DELETE' }),
    },

    bookings: {
      list: () => apiFetch('/api/admin/bookings', { method: 'GET' }),
      updateStatus: (id, status) =>
        apiFetch(`/api/admin/bookings/${id}/status`, { method: 'PUT', body: { status } }),
    },

    messages: {
      list: () => apiFetch('/api/admin/messages', { method: 'GET' }),
      delete: (id) => apiFetch(`/api/admin/messages/${id}`, { method: 'DELETE' }),
    },
  },

  programs: {
    list: () => apiFetch('/api/programs', { method: 'GET' }),
    getById: (id) => apiFetch(`/api/programs/${id}`, { method: 'GET' }),
    create: (payload) => apiFetch('/api/programs', { method: 'POST', body: payload }),
    update: (id, payload) => apiFetch(`/api/programs/${id}`, { method: 'PUT', body: payload }),
    delete: (id) => apiFetch(`/api/programs/${id}`, { method: 'DELETE' }),
  },

  trainers: {
    list: () => apiFetch('/api/trainers', { method: 'GET' }),
    getById: (id) => apiFetch(`/api/trainers/${id}`, { method: 'GET' }),
    updateProfile: (id, payload) => apiFetch(`/api/trainers/${id}`, { method: 'PUT', body: payload }),
    getBookings: (id) => apiFetch(`/api/trainers/${id}/bookings`, { method: 'GET' }),
  },

  memberships: {
    list: () => apiFetch('/api/membership-plans', { method: 'GET' }),
    getById: (id) => apiFetch(`/api/membership-plans/${id}`, { method: 'GET' }),
    create: (payload) => apiFetch('/api/membership-plans', { method: 'POST', body: payload }),
    update: (id, payload) => apiFetch(`/api/membership-plans/${id}`, { method: 'PUT', body: payload }),
    delete: (id) => apiFetch(`/api/membership-plans/${id}`, { method: 'DELETE' }),
  },

  bookings: {
    create: (payload) => apiFetch('/api/bookings/create', { method: 'POST', body: payload }),
    listAllForAdmin: () => apiFetch('/api/bookings/all', { method: 'GET' }),
    listByUser: (userId) => apiFetch(`/api/bookings/user/${userId}`, { method: 'GET' }),
    updateStatus: (id, status) => apiFetch(`/api/bookings/update-status/${id}`, { method: 'PUT', body: status }),
    delete: (id) => apiFetch(`/api/bookings/delete/${id}`, { method: 'DELETE' }),
  },

  contact: {
    send: (payload) => apiFetch('/api/contact/send', { method: 'POST', body: payload }),
    listAllForAdmin: () => apiFetch('/api/contact/all', { method: 'GET' }),
    delete: (id) => apiFetch(`/api/contact/delete/${id}`, { method: 'DELETE' }),
  },
};

