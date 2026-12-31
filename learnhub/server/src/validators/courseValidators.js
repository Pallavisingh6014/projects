
import { z } from 'zod';

const courseFields = {
  title: z
    .string({ error: 'Course title is required' })
    .trim()
    .min(5, 'Title must be at least 5 characters')
    .max(120, 'Title cannot exceed 120 characters'),

  shortDescription: z
    .string({ error: 'Short description is required' })
    .trim()
    .min(1, 'Short description is required')
    .max(200, 'Short description cannot exceed 200 characters'),

  description: z
    .string({ error: 'Description is required' })
    .trim()
    .min(1, 'Description is required')
    .max(5000, 'Description cannot exceed 5000 characters'),

  category: z
    .string({ error: 'Category is required' })
    .regex(/^[0-9a-fA-F]{24}$/, 'Invalid category ID'),

  thumbnail: z
    .string()
    .trim()
    .default(''),

  price: z
    .number()
    .min(0, 'Price cannot be negative')
    .default(0),

  level: z
    .enum(['beginner', 'intermediate', 'advanced'])
    .default('beginner'),

  teachingLanguage: z
    .string()
    .trim()
    .min(1, 'Teaching language is required')
    .default('English'),
};

export const createCourseSchema = z.object(courseFields);

export const updateCourseSchema = z
  .object(courseFields)
  .partial()
  .refine(
    (data) => Object.keys(data).length > 0,
    'Provide at least one field to update',
  );
