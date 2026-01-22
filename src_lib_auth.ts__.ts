import { backendAPI } from './api';

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: 'admin' | 'teacher' | 'parent' | 'student';
  profileImage?: string;
  requiresPasswordChange: boolean;
  isInitialAdmin: boolean;
}

export const authService = {
  // ✅ Login with your 7 admin accounts
  async login(email: string, password: string): Promise<{success: boolean; user?: User; message?: string; token?: string}> {
    try {
      const response = await backendAPI.login(email, password);
      
      if (response.data.success && response.data.token) {
        localStorage.setItem('auth_token', response.data.token);
        localStorage.setItem('user', JSON.stringify(response.data.user));
        return { 
          success: true, 
          user: response.data.user,
          token: response.data.token
        };
      }
      return { success: false, message: response.data.message || 'Login failed' };
    } catch (error: any) {
      console.error('Login error:', error);
      return { 
        success: false, 
        message: error.response?.data?.message || 'Connection error. Check backend URL.' 
      };
    }
  },

  logout() {
    backendAPI.logout();
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user');
    window.location.href = '/login';
  },

  getCurrentUser(): User | null {
    if (typeof window === 'undefined') return null;
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  },

  getToken(): string | null {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem('auth_token');
  },

  isAuthenticated(): boolean {
    return !!this.getToken();
  },

  hasRole(role: User['role']): boolean {
    const user = this.getCurrentUser();
    return user?.role === role;
  },

  isAdmin(): boolean {
    return this.hasRole('admin');
  },

  isTeacher(): boolean {
    return this.hasRole('teacher');
  },

  isParent(): boolean {
    return this.hasRole('parent');
  },

  isStudent(): boolean {
    return this.hasRole('student');
  }
};