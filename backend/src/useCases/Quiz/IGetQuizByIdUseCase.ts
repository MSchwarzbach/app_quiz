import type { IQuiz } from '@/models/Quiz';

export interface IGetQuizByIdUseCase {
  execute(quizId: string): IQuiz | null;
}

