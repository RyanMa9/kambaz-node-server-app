import QuizAttemptsDao from "./dao.js";
import QuizzesDao from "../quizzes/dao.js";

export default function QuizAttemptsRoutes(app, db) {
  const attemptsDao = QuizAttemptsDao(db);
  const quizzesDao = QuizzesDao(db);

  // Submit a quiz attempt (students only)
  const submitAttempt = async (req, res) => {
    const { quizId } = req.params;
    const currentUser = req.session["currentUser"];
    if (!currentUser) {
      res.sendStatus(401);
      return;
    }

    const quiz = await quizzesDao.findQuizById(quizId);
    if (!quiz) {
      res.sendStatus(404);
      return;
    }

    // Check attempt count
    if (!quiz.multipleAttempts) {
      const count = await attemptsDao.countAttemptsForUserAndQuiz(
        currentUser._id,
        quizId
      );
      if (count >= 1) {
        res.status(403).json({ message: "No attempts remaining" });
        return;
      }
    } else {
      const count = await attemptsDao.countAttemptsForUserAndQuiz(
        currentUser._id,
        quizId
      );
      if (count >= quiz.howManyAttempts) {
        res.status(403).json({ message: "No attempts remaining" });
        return;
      }
    }

    // Grade the attempt
    const { answers } = req.body; // { questionId: answer }
    let score = 0;
    let total = 0;
    for (const q of quiz.questions) {
      total += q.points;
      const userAnswer = answers[q._id];
      if (q.type === "MULTIPLE_CHOICE") {
        const correct = q.choices.find((c) => c.isCorrect);
        if (correct && userAnswer === correct._id) score += q.points;
      } else if (q.type === "TRUE_FALSE") {
        if (userAnswer === q.correctAnswer) score += q.points;
      } else if (q.type === "FILL_BLANK") {
        const accepted = q.blanks.map((b) => b.toLowerCase());
        if (userAnswer && accepted.includes(userAnswer.toLowerCase()))
          score += q.points;
      }
    }

    const attempt = await attemptsDao.createAttempt({
      quiz: quizId,
      user: currentUser._id,
      answers,
      score,
      total,
    });
    res.json(attempt);
  };

  // Get the current user's last attempt for a quiz
  const getMyLastAttempt = async (req, res) => {
    const { quizId } = req.params;
    const currentUser = req.session["currentUser"];
    if (!currentUser) {
      res.sendStatus(401);
      return;
    }
    const attempt = await attemptsDao.findLastAttemptForUserAndQuiz(
      currentUser._id,
      quizId
    );
    res.json(attempt || null);
  };

  // Get attempt count for current user
  const getMyAttemptCount = async (req, res) => {
    const { quizId } = req.params;
    const currentUser = req.session["currentUser"];
    if (!currentUser) {
      res.sendStatus(401);
      return;
    }
    const count = await attemptsDao.countAttemptsForUserAndQuiz(
      currentUser._id,
      quizId
    );
    res.json({ count });
  };

  app.post("/api/quizzes/:quizId/attempts", submitAttempt);
  app.get("/api/quizzes/:quizId/attempts/my", getMyLastAttempt);
  app.get("/api/quizzes/:quizId/attempts/my/count", getMyAttemptCount);
}
