import User from '../models/User.js';
import AppError from '../utils/AppError.js';

const EMAIL_TAKEN = 'An account with this email already exists';

export async function registerUser({ name, email, password, role }) {
  const existingUser = await User.exists({ email });
  if (existingUser) {
    throw new AppError(EMAIL_TAKEN, 409);
  }

  try {
    return await User.create({ name, email, password, role });
  } catch (error) {
    if (error.code === 11000) {
      throw new AppError(EMAIL_TAKEN, 409);
    }
    throw error;
  }
}

export async function loginUser({ email, password }) {
  const user = await User.findOne({ email }).select('+password');
  const isMatch = user ? await user.comparePassword(password) : false;

  if (!isMatch) {
    throw new AppError('Invalid email or password', 401);
  }

  if (!user.isActive) {
    throw new AppError('Your account has been deactivated', 403);
  }

  return user;
}

export async function getUserById(id) {
  const user = await User.findById(id);
  if (!user || !user.isActive) {
    throw new AppError('Please log in again', 401);
  }
  return user;
}