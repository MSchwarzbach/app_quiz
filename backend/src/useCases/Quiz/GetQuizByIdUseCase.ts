import { QuizDataProvider } from '@/providers/Quiz';
import type { IQuiz } from '@/models/Quiz';
import type { IGetQuizByIdUseCase } from './IGetQuizByIdUseCase';

export class GetQuizByIdUseCase implements IGetQuizByIdUseCase {
  execute(quizId: string): IQuiz | null {
    const quiz = QuizDataProvider.getQuizById(quizId);
    return quiz || null;
  }
}

