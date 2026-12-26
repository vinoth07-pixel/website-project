async function request(path, options = {}) {
  const res = await fetch(path, {
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data.error || `Request failed (${res.status})`);
    err.status = res.status;
    err.fieldErrors = data.fieldErrors || null;
    throw err;
  }
  return data;
}

export const api = {
  getBootstrap: () => request('/api/bootstrap'),
  getProperties: (params = {}) => {
    const sp = new URLSearchParams();
    Object.entries(params).forEach(([k, v]) => {
      if (v !== undefined && v !== null && v !== '') sp.set(k, String(v));
    });
    const qs = sp.toString();
    return request(`/api/properties${qs ? `?${qs}` : ''}`);
  },
  getPropertyBySlug: (slug) => request(`/api/properties/${encodeURIComponent(slug)}`),
  getProjects: (params = {}) => {
    const sp = new URLSearchParams();
    Object.entries(params).forEach(([k, v]) => {
      if (v !== undefined && v !== null && v !== '') sp.set(k, String(v));
    });
    const qs = sp.toString();
    return request(`/api/projects${qs ? `?${qs}` : ''}`);
  },
  getProjectBySlug: (slug) => request(`/api/projects/${encodeURIComponent(slug)}`),
  getLocationBySlug: (slug) => request(`/api/locations/${encodeURIComponent(slug)}`),
  submitEnquiry: (payload) =>
    request('/api/enquiries', { method: 'POST', body: JSON.stringify(payload) }),
  submitSiteVisit: (payload) =>
    request('/api/site-visits', { method: 'POST', body: JSON.stringify(payload) }),
};
