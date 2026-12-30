import mongoose from 'mongoose';

const { ObjectId } = mongoose.Schema.Types;

const resourceSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    url: { type: String, required: true, trim: true },
  },
  { _id: false },
);

const lessonSchema = new mongoose.Schema(
  {
    course: { type: ObjectId, ref: 'Course', required: true, index: true },
    section: { type: ObjectId, ref: 'Section', required: true },
    title: {
      type: String,
      required: [true, 'Lesson title is required'],
      trim: true,
      maxlength: [150, 'Lesson title cannot exceed 150 characters'],
    },
    type: {
      type: String,
      enum: ['video', 'article'],
      default: 'video',
    },
    videoUrl: { type: String, default: '', trim: true },
    content: {
      type: String,
      default: '',
      maxlength: [20000, 'Content cannot exceed 20000 characters'],
    },
    durationMinutes: { type: Number, default: 0, min: 0 },
    order: {
      type: Number,
      required: [true, 'Lesson order is required'],
      min: [1, 'Order must start from 1'],
    },
    isPreview: { type: Boolean, default: false },
    resources: [resourceSchema],
  },
  { timestamps: true },
);

lessonSchema.index({ section: 1, order: 1 });

const Lesson = mongoose.model('Lesson', lessonSchema);

export default Lesson;