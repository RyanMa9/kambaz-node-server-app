import mongoose from "mongoose";

const questionSchema = new mongoose.Schema(
  {
    _id: String,
    title: String,
    type: {
      type: String,
      enum: ["MULTIPLE_CHOICE", "TRUE_FALSE", "FILL_BLANK"],
      default: "MULTIPLE_CHOICE",
    },
    points: { type: Number, default: 1 },
    question: String,
    choices: [{ _id: String, text: String, isCorrect: Boolean }],
    correctAnswer: Boolean, // for TRUE_FALSE
    blanks: [String], // for FILL_BLANK
  },
  { _id: false }
);

const quizSchema = new mongoose.Schema(
  {
    _id: String,
    title: { type: String, default: "New Quiz" },
    description: { type: String, default: "" },
    course: { type: String, ref: "CourseModel" },
    quizType: { type: String, default: "GRADED_QUIZ" },
    points: { type: Number, default: 0 },
    assignmentGroup: { type: String, default: "QUIZZES" },
    shuffleAnswers: { type: Boolean, default: true },
    timeLimit: { type: Number, default: 20 },
    multipleAttempts: { type: Boolean, default: false },
    howManyAttempts: { type: Number, default: 1 },
    showCorrectAnswers: { type: String, default: "immediately" },
    accessCode: { type: String, default: "" },
    oneQuestionAtATime: { type: Boolean, default: true },
    webcamRequired: { type: Boolean, default: false },
    lockQuestionsAfterAnswering: { type: Boolean, default: false },
    dueDate: Date,
    availableDate: Date,
    untilDate: Date,
    published: { type: Boolean, default: false },
    questions: [questionSchema],
  },
  { collection: "quizzes" }
);

export default quizSchema;
