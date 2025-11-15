import { QuizDataProvider } from '@/providers/Quiz';
import type { IQuiz } from '@/models/Quiz';
import type { IGetQuizzesUseCase } from './IGetQuizzesUseCase';

export class GetQuizzesUseCase implements IGetQuizzesUseCase {
  execute(): IQuiz[] {
    return QuizDataProvider.getAllQuizzes();
  }
}

