import { v4 as uuidv4 } from "uuid";
import model from "./model.js";

export default function QuizAttemptsDao(db) {
  function createAttempt(attempt) {
    const newAttempt = { ...attempt, _id: uuidv4() };
    return model.create(newAttempt);
  }
  function findAttemptsForUserAndQuiz(userId, quizId) {
    return model.find({ user: userId, quiz: quizId }).sort({ takenAt: -1 });
  }
  function countAttemptsForUserAndQuiz(userId, quizId) {
    return model.countDocuments({ user: userId, quiz: quizId });
  }
  function findLastAttemptForUserAndQuiz(userId, quizId) {
    return model.findOne({ user: userId, quiz: quizId }).sort({ takenAt: -1 });
  }
  return {
    createAttempt,
    findAttemptsForUserAndQuiz,
    countAttemptsForUserAndQuiz,
    findLastAttemptForUserAndQuiz,
  };
}
