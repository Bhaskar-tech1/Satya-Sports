/* ============================================
   SREE SATYA SPORTS — Auth System
   Mock Authentication for Admin
   ============================================ */

const Auth = {
  SESSION_KEY: 'satya_admin_session',
  
  // Admin credentials
  ADMIN_USERNAME: 'SSadmin',
  ADMIN_PASSWORD: 'SS@1234',

  // Login
  login(username, password) {
    if (username === this.ADMIN_USERNAME && password === this.ADMIN_PASSWORD) {
      const session = {
        username: username,
        loggedIn: true,
        timestamp: Date.now()
      };
      localStorage.setItem(this.SESSION_KEY, JSON.stringify(session));
      return { success: true };
    }
    return { success: false, message: 'Invalid username or password' };
  },

  // Logout
  logout() {
    localStorage.removeItem(this.SESSION_KEY);
    window.location.href = window.location.pathname;
  },

  // Check if logged in
  isLoggedIn() {
    try {
      const session = JSON.parse(localStorage.getItem(this.SESSION_KEY));
      if (session && session.loggedIn) {
        // Session expires after 24 hours
        if (Date.now() - session.timestamp < 24 * 60 * 60 * 1000) {
          return true;
        }
        this.logout();
      }
      return false;
    } catch (e) {
      return false;
    }
  },

  // Get current session
  getSession() {
    try {
      return JSON.parse(localStorage.getItem(this.SESSION_KEY));
    } catch (e) {
      return null;
    }
  },

  // Guard — redirect if not authenticated
  guard() {
    if (!this.isLoggedIn()) {
      return false;
    }
    return true;
  }
};
