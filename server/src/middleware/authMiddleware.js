
import { COOKIE_NAME, verifyToken } from '../utils/token.js';
import { getUserById } from '../services/authService.js';
import AppError from '../utils/AppError.js';

export async function protect(req, res, next) {
  try {
    const token = req.cookies?.[COOKIE_NAME];

    if (!token) {
      throw new AppError('Please log in to continue', 401);
    }

    let decoded;

    try {
      decoded = verifyToken(token);
    } catch {
      throw new AppError('Invalid or expired login session', 401);
    }

    const user = await getUserById(decoded.sub);

    req.user = user;

    next();
  } catch (error) {
    next(error);
  }
}
