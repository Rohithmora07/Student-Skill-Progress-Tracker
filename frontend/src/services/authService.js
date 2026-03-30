// Auth service for managing user authentication and localStorage
const STORAGE_KEY = 'user';

export const authService = {
  // Save user to localStorage
  setUser: (user) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    } catch (error) {
      console.error('Failed to save user to localStorage:', error);
    }
  },

  // Get user from localStorage
  getUser: () => {
    try {
      const user = localStorage.getItem(STORAGE_KEY);
      return user ? JSON.parse(user) : null;
    } catch (error) {
      console.error('Failed to parse user from localStorage:', error);
      return null;
    }
  },

  // Check if user is authenticated
  isAuthenticated: () => {
    try {
      return localStorage.getItem(STORAGE_KEY) !== null;
    } catch (error) {
      console.error('Failed to check authentication:', error);
      return false;
    }
  },

  // Clear user from localStorage (logout)
  logout: () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      console.error('Failed to clear user from localStorage:', error);
    }
  },
};
