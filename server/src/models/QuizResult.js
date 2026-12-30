import mongoose from 'mongoose';

const { ObjectId } = mongoose.Schema.Types;

const answerSchema = new mongoose.Schema(
  {
    question: { type: ObjectId, required: true },
    selectedOption: { type: Number, default: null, min: 0 },
  },
  { _id: false },
);

const quizResultSchema = new mongoose.Schema(
  {
    student: { type: ObjectId, ref: 'User', required: true },
    quiz: { type: ObjectId, ref: 'Quiz', required: true },
    course: { type: ObjectId, ref: 'Course', required: true, index: true },
    answers: [answerSchema],
    score: { type: Number, required: true, min: 0 },
    totalMarks: { type: Number, required: true, min: 1 },
    percentage: { type: Number, required: true, min: 0, max: 100 },
    passed: { type: Boolean, required: true },
  },
  { timestamps: true },
);

quizResultSchema.index({ student: 1, quiz: 1, createdAt: -1 });

const QuizResult = mongoose.model('QuizResult', quizResultSchema);

export default QuizResult;