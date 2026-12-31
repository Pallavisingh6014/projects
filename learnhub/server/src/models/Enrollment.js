import mongoose from 'mongoose';

const { ObjectId } = mongoose.Schema.Types;

const enrollmentSchema = new mongoose.Schema(
  {
    student: { type: ObjectId, ref: 'User', required: true },
    course: { type: ObjectId, ref: 'Course', required: true, index: true },
    completedLessons: [{ type: ObjectId, ref: 'Lesson' }],
    lastLesson: { type: ObjectId, ref: 'Lesson', default: null },
    progress: {
      type: Number,
      default: 0,
      min: [0, 'Progress cannot be below 0'],
      max: [100, 'Progress cannot exceed 100'],
    },
    completedAt: { type: Date, default: null },
  },
  { timestamps: true },
);

enrollmentSchema.index({ student: 1, course: 1 }, { unique: true });

const Enrollment = mongoose.model('Enrollment', enrollmentSchema);

export default Enrollment;