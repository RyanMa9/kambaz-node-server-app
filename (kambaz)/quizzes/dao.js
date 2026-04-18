import { v4 as uuidv4 } from "uuid";
import model from "./model.js";

export default function QuizzesDao(db) {
  function createQuiz(quiz) {
    const newQuiz = { ...quiz, _id: uuidv4() };
    return model.create(newQuiz);
  }
  function findAllQuizzes() {
    return model.find();
  }
  function findQuizzesForCourse(courseId) {
    return model.find({ course: courseId });
  }
  function findQuizById(quizId) {
    return model.findById(quizId);
  }
  function updateQuiz(quizId, quizUpdates) {
    return model.updateOne({ _id: quizId }, { $set: quizUpdates });
  }
  function deleteQuiz(quizId) {
    return model.deleteOne({ _id: quizId });
  }
  return {
    createQuiz,
    findAllQuizzes,
    findQuizzesForCourse,
    findQuizById,
    updateQuiz,
    deleteQuiz,
  };
}
