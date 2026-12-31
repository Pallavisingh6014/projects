import { randomUUID } from 'node:crypto';
import mongoose from 'mongoose';

const { ObjectId } = mongoose.Schema.Types;

const certificateSchema = new mongoose.Schema(
  {
    student: { type: ObjectId, ref: 'User', required: true },
    course: { type: ObjectId, ref: 'Course', required: true },
    certificateId: {
      type: String,
      unique: true,
      immutable: true,
      default: () => `LH-${randomUUID().toUpperCase()}`,
    },
    issuedAt: { type: Date, default: Date.now },
  },
  { timestamps: true },
);

certificateSchema.index({ student: 1, course: 1 }, { unique: true });

const Certificate = mongoose.model('Certificate', certificateSchema);

export default Certificate;
