import { Router } from 'express';
import { z } from 'zod';
import { createCategory, listCategories } from '../services/categoryService.js';
import { protect } from '../middleware/authMiddleware.js';
import { authorizeRoles } from '../middleware/roleMiddleware.js';
import validate from '../middleware/validate.js';

const router = Router();

const createCategorySchema = z.object({
  name: z
    .string({ error: 'Category name is required' })
    .trim()
    .min(2, 'Name must be at least 2 characters')
    .max(50, 'Name cannot exceed 50 characters'),
  description: z.string().trim().max(300).optional().default(''),
});

router.get('/', async (req, res) => {
  const categories = await listCategories();
  res.json({ success: true, data: { categories } });
});

router.post(
  '/',
  protect,
  authorizeRoles('admin'),
  validate(createCategorySchema),
  async (req, res) => {
    const category = await createCategory(req.body);
    res.status(201).json({ success: true, data: { category } });
  },
);

export default router;
