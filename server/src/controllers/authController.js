import { loginUser, registerUser } from '../services/authService.js';
import { clearAuthCookie, setAuthCookie, signToken } from '../utils/token.js';

function sendUserWithCookie(res, user, status, message) {
  setAuthCookie(res, signToken(user));
  res.status(status).json({ success: true, message, data: { user } });
}

export async function register(req, res) {
  const user = await registerUser(req.body);
  sendUserWithCookie(res, user, 201, 'Registration successful');
}

export async function login(req, res) {
  const user = await loginUser(req.body);
  sendUserWithCookie(res, user, 200, 'Login successful');
}

export function logout(req, res) {
  clearAuthCookie(res);
  res.json({ success: true, message: 'Logged out successfully' });
}

export function getCurrentUser(req, res) {
  res.json({ success: true, data: { user: req.user } });
}