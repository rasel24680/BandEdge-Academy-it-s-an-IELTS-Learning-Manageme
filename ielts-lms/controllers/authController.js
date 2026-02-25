const User = require('../models/User');

// Hardcoded users (works without DB)
const HARDCODED_USERS = [
  { id: 1, name: 'Admin', email: 'mezabur284352@gmail.com', password: 'Rasel123', role: 'admin' },
  { id: 2, name: 'Student', email: 'student@gmail.com', password: 'Student123', role: 'student' }
];

// In-memory signup store (resets on server restart)
const signedUpUsers = [];
let nextId = 100;

const AuthController = {
  async signup(req, res) {
    try {
      const { name, email, password, confirmPassword } = req.body;

      if (!name || !email || !password || !confirmPassword) {
        return res.status(400).json({ message: 'All fields are required' });
      }

      if (password !== confirmPassword) {
        return res.status(400).json({ message: 'Passwords do not match' });
      }

      // Check hardcoded + in-memory users
      const allUsers = [...HARDCODED_USERS, ...signedUpUsers];
      if (allUsers.find(u => u.email === email)) {
        return res.status(400).json({ message: 'Email already registered' });
      }

      signedUpUsers.push({ id: nextId++, name, email, password, role: 'student' });
      res.json({ message: 'Signup successful! Please login.' });
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: 'Error during signup' });
    }
  },

  async login(req, res) {
    try {
      const { email, password, role } = req.body;

      if (!email || !password || !role) {
        return res.status(400).json({ message: 'Email, password and role are required' });
      }

      // Check hardcoded users + in-memory signups
      const allUsers = [...HARDCODED_USERS, ...signedUpUsers];
      const user = allUsers.find(u => u.email === email);

      if (!user) {
        return res.status(400).json({ message: 'Invalid email or password' });
      }

      if (user.role !== role) {
        return res.status(400).json({ message: `This account is not a ${role}` });
      }

      if (password !== user.password) {
        return res.status(400).json({ message: 'Invalid email or password' });
      }

      req.session.user = {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role
      };

      res.json({ message: 'Login successful!', user: req.session.user });
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: 'Error during login' });
    }
  },

  logout(req, res) {
    req.session.destroy((err) => {
      if (err) {
        return res.status(500).json({ message: 'Logout failed' });
      }
      res.json({ message: 'Logged out successfully' });
    });
  },

  getProfile(req, res) {
    try {
      if (!req.session.user) {
        return res.status(401).json({ message: 'Not authenticated' });
      }
      res.json(req.session.user);
    } catch (error) {
      res.status(500).json({ message: 'Error fetching profile' });
    }
  }
};

module.exports = AuthController;
