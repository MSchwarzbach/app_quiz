import { QuizDataProvider } from '@/providers/Quiz';
import { StorageProvider } from '@/providers/User';
import type { IQuizResult, IQuizAttempt, IUserAnswer } from '@/models/Quiz';
import type { ISubmitQuizUseCase } from './ISubmitQuizUseCase';
import type { IFeedbackStrategy } from '@/strategies';
import { v4 as uuidv4 } from 'uuid';

export class SubmitQuizUseCase implements ISubmitQuizUseCase {
  constructor(private readonly feedbackStrategy: IFeedbackStrategy) {}

  execute(quizId: string, userId: string, answers: number[]): IQuizResult | null {
    const quiz = QuizDataProvider.getQuizById(quizId);
    
    if (!quiz) {
      return null;
    }

    if (answers.length !== quiz.questions.length) {
      return null;
    }

    const userAnswers: IUserAnswer[] = [];
    let correctCount = 0;

    quiz.questions.forEach((question, index) => {
      const isCorrect = answers[index] === question.correctAnswer;
      if (isCorrect) {
        correctCount++;
      }

      userAnswers.push({
        questionId: String(question.id),
        selectedAnswer: answers[index],
        isCorrect,
      });
    });

    const percentage = Math.round((correctCount / quiz.questions.length) * 100);
    const feedback = this.feedbackStrategy.getFeedback(percentage);

    // Save attempt to storage
    const attempt: IQuizAttempt = {
      id: uuidv4(),
      quizId,
      userId,
      answers,
      score: correctCount,
      percentage,
      completedAt: new Date(),
    };

    StorageProvider.saveQuizAttempt(attempt);

    return {
      quizId,
      totalQuestions: quiz.questions.length,
      correctAnswers: correctCount,
      percentage,
      answers: userAnswers,
      feedback,
    };
  }
}

