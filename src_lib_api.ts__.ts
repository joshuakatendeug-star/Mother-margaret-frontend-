import axios from 'axios';

// CONNECT TO YOUR BACKEND - Update this URL
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:10000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

// Request interceptor - adds auth token
api.interceptors.request.use(
  (config) => {
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('auth_token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor - handles errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      if (typeof window !== 'undefined') {
        localStorage.removeItem('auth_token');
        localStorage.removeItem('user');
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

// COMPLETE BACKEND API FUNCTIONS
export const backendAPI = {
  // ✅ Authentication
  login: (email: string, password: string) => 
    api.post('/api/auth/login', { email, password }),

  logout: () => {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user');
  },

  // ✅ School Information (EXACTLY matches your backend)
  getSchoolInfo: () => api.get('/api/school/info'),

  // ✅ Student Management (EXACTLY matches your backend)
  registerStudent: (data: any) => api.post('/api/students/register', data),
  getStudents: () => api.get('/api/students'),
  getStudent: (id: string) => api.get(`/api/students/${id}`),
  updateStudent: (id: string, data: any) => api.put(`/api/students/${id}`, data),

  // ✅ Payment Management
  getPayments: () => api.get('/api/payments'),
  createPayment: (data: any) => api.post('/api/payments', data),
  verifyPayment: (id: string) => api.post(`/api/payments/${id}/verify`),

  // ✅ Assignment Management
  getAssignments: () => api.get('/api/assignments'),
  createAssignment: (data: any) => api.post('/api/assignments', data),
  submitAssignment: (id: string, data: any) => api.post(`/api/assignments/${id}/submit`, data),

  // ✅ User Management
  getUsers: (role?: string) => api.get('/api/users', { params: { role } }),
  createUser: (data: any) => api.post('/api/users', data),
  updateUser: (id: string, data: any) => api.put(`/api/users/${id}`, data),

  // ✅ System
  initializeSystem: () => api.get('/api/init'),
  getHealth: () => api.get('/health'),
  getPortalsInfo: () => api.get('/api/portals'),

  // ✅ Announcements
  getAnnouncements: () => api.get('/api/announcements'),
  createAnnouncement: (data: any) => api.post('/api/announcements', data),
};

// AI Service for all portals
export const aiService = {
  generateContent: async (prompt: string, context: string, portal: string) => {
    try {
      // Connect to DeepSeek API
      const response = await axios.post(
        'https://api.deepseek.com/v1/chat/completions',
        {
          model: 'deepseek-chat',
          messages: [
            {
              role: 'system',
              content: `You are an AI assistant for ${portal} portal at Mother Margaret Junior School Uganda. ${context}`
            },
            { role: 'user', content: prompt }
          ],
          max_tokens: 500
        },
        {
          headers: {
            'Authorization': `Bearer ${process.env.NEXT_PUBLIC_DEEPSEEK_API_KEY}`,
            'Content-Type': 'application/json'
          }
        }
      );
      return response.data.choices[0].message.content;
    } catch (error) {
      console.error('AI Error:', error);
      // Fallback response
      return `AI-generated content for "${prompt}" will appear here when API key is added.`;
    }
  }
};

export default api;