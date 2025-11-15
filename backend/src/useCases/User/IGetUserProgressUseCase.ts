import type { IUserProgress } from '@/models/User';

export interface IGetUserProgressUseCase {
  execute(userId: string): IUserProgress | null;
}

