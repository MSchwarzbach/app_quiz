import type { IQuizResult } from '@/models/Quiz';

export interface ISubmitQuizUseCase {
  execute(quizId: string, userId: string, answers: number[]): IQuizResult | null;
}

