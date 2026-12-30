import Category from '../models/Category.js';
import AppError from '../utils/AppError.js';

export async function listCategories() {
  return Category.find().sort({ name: 1 });
}

export async function createCategory({ name, description = '' }) {
  const existing = await Category.findOne({
    name: new RegExp(`^${name.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`, 'i'),
  });
  if (existing) {
    throw new AppError('Category already exists', 409);
  }
  return Category.create({
    name: name.trim(),
    description: description.trim(),
  });
}
