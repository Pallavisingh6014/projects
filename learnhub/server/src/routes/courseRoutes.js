import { Router } from 'express';
import {
  create,
  getBySlug,
  listMine,
  listPublished,
  remove,
  update,
} from '../controllers/courseController.js';
import { protect } from '../middleware/authMiddleware.js';
import { authorizeRoles } from '../middleware/roleMiddleware.js';
import validate from '../middleware/validate.js';
import {
  createCourseSchema,
  updateCourseSchema,
} from '../validators/courseValidators.js';

const router = Router();

// Public catalog routes
router.get('/', listPublished);
router.get('/:slug', getBySlug);

// Instructor management routes
router.get('/mine', protect, authorizeRoles('instructor', 'admin'), listMine);
router.post(
  '/',
  protect,
  authorizeRoles('instructor', 'admin'),
  validate(createCourseSchema),
  create,
);
router.patch(
  '/:courseId',
  protect,
  authorizeRoles('instructor', 'admin'),
  validate(updateCourseSchema),
  update,
);
router.delete(
  '/:courseId',
  protect,
  authorizeRoles('instructor', 'admin'),
  remove,
);

export default router;
