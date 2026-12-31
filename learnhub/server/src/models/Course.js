import mongoose from 'mongoose';

const { ObjectId } = mongoose.Schema.Types;

const courseSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Course title is required'],
      trim: true,
      minlength: [5, 'Title must be at least 5 characters'],
      maxlength: [120, 'Title cannot exceed 120 characters'],
    },
    slug: { type: String, required: true, unique: true },
    shortDescription: {
      type: String,
      required: [true, 'Short description is required'],
      trim: true,
      maxlength: [200, 'Short description cannot exceed 200 characters'],
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      maxlength: [5000, 'Description cannot exceed 5000 characters'],
    },
    instructor: { type: ObjectId, ref: 'User', required: true, index: true },
    category: { type: ObjectId, ref: 'Category', required: true, index: true },
    thumbnail: { type: String, default: '' },
    price: { type: Number, default: 0, min: [0, 'Price cannot be negative'] },
    level: {
      type: String,
      enum: ['beginner', 'intermediate', 'advanced'],
      default: 'beginner',
    },
    teachingLanguage: { type: String, default: 'English', trim: true },
    status: {
      type: String,
      enum: ['draft', 'pending', 'approved', 'rejected'],
      default: 'draft',
      index: true,
    },
    rejectionReason: { type: String, default: '' },
    ratingAverage: { type: Number, default: 0, min: 0, max: 5 },
    ratingCount: { type: Number, default: 0, min: 0 },
    enrollmentCount: { type: Number, default: 0, min: 0 },
  },
  { timestamps: true },
);

courseSchema.index({ title: 'text', shortDescription: 'text' });

courseSchema.pre('validate', function createSlug() {
  if (this.title && !this.slug) {
    const base = this.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
    this.slug = `${base || 'course'}-${this._id.toString().slice(-6)}`;
  }
});

const Course = mongoose.model('Course', courseSchema);

export default Course;
