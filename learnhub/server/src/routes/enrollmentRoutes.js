import { Router } from 'express';
import { isValidObjectId } from 'mongoose';
import Course from '../models/Course.js';
import Enrollment from '../models/Enrollment.js';
import { protect } from '../middleware/authMiddleware.js';
import AppError from '../utils/AppError.js';

const router = Router();

// Is the logged-in user enrolled in this course?
router.get('/:courseId', protect, async (req, res) => {
  const { courseId } = req.params;
  if (!isValidObjectId(courseId)) throw new AppError('Course not found', 404);

  const found = await Enrollment.exists({
    student: req.user._id,
    course: courseId,
  });
  res.json({ success: true, data: { enrolled: Boolean(found) } });
});

// Enroll the logged-in student
router.post('/:courseId', protect, async (req, res) => {
  const { courseId } = req.params;
  if (req.user.role !== 'student') {
    throw new AppError('Only students can enroll', 403);
  }
  if (!isValidObjectId(courseId)) throw new AppError('Course not found', 404);

  const course = await Course.exists({ _id: courseId, status: 'approved' });
  if (!course) throw new AppError('Course not found', 404);

  try {
    await Enrollment.create({ student: req.user._id, course: courseId });
  } catch (error) {
    if (error.code === 11000) {
      throw new AppError('You are already enrolled', 409);
    }
    throw error;
  }

  await Course.updateOne({ _id: courseId }, { $inc: { enrollmentCount: 1 } });
  res.status(201).json({ success: true, data: { enrolled: true } });
});

export default router;