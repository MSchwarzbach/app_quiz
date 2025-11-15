import type { IQuiz } from '@/models/Quiz';

export interface IGetQuizzesUseCase {
  execute(): IQuiz[];
}

