import mongoose from "mongoose";
import attemptSchema from "./schema.js";
const attemptModel = mongoose.model("QuizAttemptModel", attemptSchema);
export default attemptModel;
