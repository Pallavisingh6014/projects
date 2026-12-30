
import { Router } from 'express';

import {
  register,
  login,
  logout,
  getCurrentUser,
} from '../controllers/authController.js';

import { protect } from '../middleware/authMiddleware.js';
import validate from '../middleware/validate.js';

import {
  registerSchema,
  loginSchema,
} from '../validators/authValidators.js';

const router = Router();

router.post('/register', validate(registerSchema), register);
router.post('/login', validate(loginSchema), login);
router.post('/logout', logout);
router.get('/me', protect, getCurrentUser);

export default router;
