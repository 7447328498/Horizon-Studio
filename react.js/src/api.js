const API_BASE = '/api';

function getHeaders(isFormData = false, skipAuth = false) {
  const token = localStorage.getItem('token');
  const sessionId = localStorage.getItem('sessionId');
  const headers = {};
  if (!skipAuth && token) headers['Authorization'] = `Bearer ${token}`;
  if (sessionId) headers['X-Session-Id'] = sessionId;
  if (!isFormData) headers['Content-Type'] = 'application/json';
  return headers;
}

// Global request handler
async function request(endpoint, options = {}) {
  const isFormData = options.body instanceof FormData;
  const skipAuth = Boolean(options.skipAuth || endpoint === '/auth/login');
  const config = {
    ...options,
    headers: {
      ...getHeaders(isFormData, skipAuth),
      ...options.headers,
    },
  };

  const response = await fetch(`${API_BASE}${endpoint}`, config);
   
  if (!response.ok) {
    // Handle error responses - try to parse JSON for error message
    let errorMessage = `Request failed (${response.status})`;
    try {
      const text = await response.text();
      if (text && text.trim().length > 0) {
        const errorData = JSON.parse(text);
        if (errorData.data && typeof errorData.data === 'object' && !Array.isArray(errorData.data)) {
          const fieldMsgs = Object.values(errorData.data).filter(Boolean);
          errorMessage = fieldMsgs.length > 0 ? fieldMsgs.join(', ') : (errorData.message || errorMessage);
        } else {
          errorMessage = errorData.message || errorMessage;
        }
      } else {
        errorMessage = response.status === 403 ? 'Access denied / Forbidden' : (response.statusText || errorMessage);
      }
    } catch {
      errorMessage = response.status === 403 ? 'Access denied / Forbidden' : (response.statusText || errorMessage);
    }
    
    if (response.status === 401 || response.status === 403) {
      if (localStorage.getItem('token')) {
        localStorage.removeItem('token');
        window.dispatchEvent(new Event('auth:expired'));
      }
    }
    throw new Error(errorMessage);
  }
  
  // Parse JSON for successful responses
  let data;
  try {
    data = await response.json();
  } catch (e) {
    // If successful response has no body or invalid JSON, return empty object
    console.warn('Successful response had invalid or empty JSON body', e);
    data = {};
  }
  
  // The backend uses an ApiResponse format with { success, message, data }
  return data.data; 
}

export const api = {
  // Auth
  login: (credentials) => request('/auth/login', { method: 'POST', body: JSON.stringify(credentials), skipAuth: true }),
  
  // Dashboard
  getStats: () => request('/dashboard/stats'),

  // Config (Hero, About, Contact, home video)
  getConfig: () => request('/config'),
  updateConfigAll: (configObj) => request('/config', { method: 'PUT', body: JSON.stringify(configObj) }),
  updateConfigOne: (key, value) => request(`/config/${key}`, { method: 'PUT', body: JSON.stringify({ value }) }),
  deleteConfigOne: (key) => request(`/config/${key}`, { method: 'DELETE' }),
  deleteHomeVideo: () => request('/config/home-video', { method: 'DELETE' }),
  uploadHeroSlide: (file) => {
    const formData = new FormData();
    formData.append('file', file);
    return request('/config/upload-hero-slide', { method: 'POST', body: formData });
  },
  uploadHomeVideo: (file) => {
    const formData = new FormData();
    formData.append('file', file);
    return request('/config/upload-home-video', { method: 'POST', body: formData });
  },
  
  // Projects
  getProjects: () => request('/projects'),
  createProject: (data) => request('/projects', { method: 'POST', body: JSON.stringify(data) }),
  updateProject: (id, data) => request(`/projects/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteProject: (id) => request(`/projects/${id}`, { method: 'DELETE' }),
  uploadProjectImage: (id, file) => {
    const formData = new FormData();
    formData.append('file', file);
    return request(`/projects/${id}/upload-image`, { method: 'POST', body: formData });
  },

  // Services
  getServices: () => request('/services'),
  createService: (data) => request('/services', { method: 'POST', body: JSON.stringify(data) }),
  updateService: (id, data) => request(`/services/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteService: (id) => request(`/services/${id}`, { method: 'DELETE' }),

  // Testimonials
  getTestimonials: () => request('/testimonials'),
  createTestimonial: (data) => request('/testimonials', { method: 'POST', body: JSON.stringify(data) }),
  updateTestimonial: (id, data) => request(`/testimonials/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteTestimonial: (id) => request(`/testimonials/${id}`, { method: 'DELETE' }),

  // Gallery
  getGallery: () => request('/gallery'),
  createGallery: (data) => request('/gallery', { method: 'POST', body: JSON.stringify(data) }),
  updateGallery: (id, caption, url) => request(`/gallery/${id}`, { method: 'PATCH', body: JSON.stringify({ caption, url }) }),
  uploadGalleryImage: (file, caption) => {
    const formData = new FormData();
    formData.append('file', file);
    if (caption) formData.append('caption', caption);
    return request('/gallery/upload', { method: 'POST', body: formData });
  },
  deleteGallery: (id) => request(`/gallery/${id}`, { method: 'DELETE' }),

  // Blogs
  getBlogs: () => request('/blogs'),
  createBlog: (data) => request('/blogs', { method: 'POST', body: JSON.stringify(data) }),
  updateBlog: (id, data) => request(`/blogs/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteBlog: (id) => request(`/blogs/${id}`, { method: 'DELETE' }),
  uploadBlogImage: (file) => {
    const formData = new FormData();
    formData.append('file', file);
    return request('/blogs/upload', { method: 'POST', body: formData });
  },

  // Inquiries
  getInquiries: () => request('/inquiries'),
  createInquiry: (data) => request('/inquiries', { method: 'POST', body: JSON.stringify(data) }),
  markInquiryContacted: (id) => request(`/inquiries/${id}/mark-contacted`, { method: 'PATCH' }),
  updateInquiryStatus: (id, contacted) => request(`/inquiries/${id}/status`, { method: 'PATCH', body: JSON.stringify({ contacted }) }),
  updateInquiry: (id) => request(`/inquiries/${id}/mark-contacted`, { method: 'PATCH' }),
  deleteInquiry: (id) => request(`/inquiries/${id}`, { method: 'DELETE' }),

  // Admin Profile & Account Management
  getProfile: () => request('/admin/profile'),
  updateProfile: (data) => request('/admin/profile', { method: 'PUT', body: JSON.stringify(data) }),
  updateCompany: (data) => request('/admin/profile/company', { method: 'PUT', body: JSON.stringify(data) }),
  uploadAvatar: (file) => {
    const formData = new FormData();
    formData.append('avatar', file);
    return request('/admin/profile/avatar', { method: 'POST', body: formData });
  },
  removeAvatar: () => request('/admin/profile/avatar', { method: 'DELETE' }),
  changePassword: (data) => request('/admin/profile/change-password', { method: 'POST', body: JSON.stringify(data) }),
  setup2FA: () => request('/admin/profile/2fa/setup'),
  verify2FA: (code) => request('/admin/profile/2fa/verify', { method: 'POST', body: JSON.stringify({ code }) }),
  disable2FA: (code) => request('/admin/profile/2fa/disable', { method: 'POST', body: JSON.stringify({ code }) }),
  get2FAStatus: () => request('/admin/profile/2fa/status'),
  getSessions: () => request('/admin/profile/sessions'),
  revokeSession: (sessionId) => request('/admin/profile/sessions/revoke', { method: 'POST', body: JSON.stringify({ sessionId }) }),
  revokeOtherSessions: () => request('/admin/profile/sessions/revoke-others', { method: 'POST' }),
  getLoginHistory: (page = 0, size = 10) => request(`/admin/profile/login-history?page=${page}&size=${size}`),
  getPreferences: () => request('/admin/profile/preferences'),
  updatePreferences: (data) => request('/admin/profile/preferences', { method: 'PUT', body: JSON.stringify(data) }),
  getNotificationPreferences: () => request('/admin/profile/notifications'),
  updateNotificationPreferences: (data) => request('/admin/profile/notifications', { method: 'PUT', body: JSON.stringify(data) }),
  getActivityLogs: (page = 0, size = 15) => request(`/admin/profile/activity-logs?page=${page}&size=${size}`),
};
