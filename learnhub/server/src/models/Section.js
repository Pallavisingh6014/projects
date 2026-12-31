import mongoose from 'mongoose';

const sectionSchema = new mongoose.Schema(
  {
    course: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Course',
      required: [true, 'Course is required'],
    },
    title: {
      type: String,
      required: [true, 'Section title is required'],
      trim: true,
      maxlength: [120, 'Section title cannot exceed 120 characters'],
    },
    order: {
      type: Number,
      required: [true, 'Section order is required'],
      min: [1, 'Order must start from 1'],
    },
  },
  { timestamps: true },
);

sectionSchema.index({ course: 1, order: 1 });

const Section = mongoose.model('Section', sectionSchema);

export default Section;