import mongoose from 'mongoose';

const { ObjectId } = mongoose.Schema.Types;

const questionSchema = new mongoose.Schema({
  text: {
    type: String,
    required: [true, 'Question text is required'],
    trim: true,
  },
  options: {
    type: [{ type: String, trim: true }],
    validate: {
      validator: (options) => options.length >= 2 && options.length <= 6,
      message: 'A question needs 2 to 6 options',
    },
  },
  correctAnswer: {
    type: Number,
    required: [true, 'Correct answer is required'],
    select: false,
    validate: {
      validator: function isValidOption(index) {
        return Number.isInteger(index) && index >= 0 && index < this.options.length;
      },
      message: 'Correct answer must match one of the options',
    },
  },
  marks: { type: Number, default: 1, min: 1 },
});

const quizSchema = new mongoose.Schema(
  {
    course: { type: ObjectId, ref: 'Course', required: true, index: true },
    section: { type: ObjectId, ref: 'Section', default: null },
    title: {
      type: String,
      required: [true, 'Quiz title is required'],
      trim: true,
      maxlength: [120, 'Quiz title cannot exceed 120 characters'],
    },
    questions: {
      type: [questionSchema],
      validate: {
        validator: (questions) => questions.length > 0,
        message: 'A quiz needs at least one question',
      },
    },
    passingScore: { type: Number, default: 60, min: 0, max: 100 },
    timeLimitMinutes: { type: Number, default: 10, min: 1 },
    isPublished: { type: Boolean, default: false },
  },
  { timestamps: true },
);

const Quiz = mongoose.model('Quiz', quizSchema);

export default Quiz;