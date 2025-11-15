import { Router } from 'express';
import { QuizController } from '@/controllers/Quiz';
import {
  GetQuizzesUseCase,
  GetQuizByIdUseCase,
  SubmitQuizUseCase,
} from '@/useCases/Quiz';
import { PerformanceFeedbackStrategy } from '@/strategies';

const router = Router();

// Create use cases
const getQuizzesUseCase = new GetQuizzesUseCase();
const getQuizByIdUseCase = new GetQuizByIdUseCase();
const submitQuizUseCase = new SubmitQuizUseCase(new PerformanceFeedbackStrategy());

// Create controller
const quizController = new QuizController(
  getQuizzesUseCase,
  getQuizByIdUseCase,
  submitQuizUseCase
);

// Define routes
router.get('/quizzes', (req, res) => quizController.getAllQuizzes(req, res));
router.get('/quizzes/:quizId', (req, res) => quizController.getQuizById(req, res));
router.post('/quizzes/:quizId/submit', (req, res) => quizController.submitQuiz(req, res));

export default router;

