import mongoose from "mongoose";

const attemptSchema = new mongoose.Schema(
  {
    _id: String,
    quiz: { type: String, ref: "QuizModel" },
    user: String,
    answers: mongoose.Schema.Types.Mixed, // { questionId: answer }
    score: Number,
    total: Number,
    takenAt: { type: Date, default: Date.now },
  },
  { collection: "quiz_attempts" }
);

export default attemptSchema;
